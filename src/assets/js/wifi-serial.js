// Configure Wi-Fi on Photon 1, P1, and Spark Core using USB CDC serial and the Web Serial API.
// Mirrors the protocol used by "particle serial wifi" in the Particle CLI (v2.x): send "w" in listening mode, 
// then answer the SSID / Security / Cipher / Password prompts.

$(document).ready(function() {
    $('.wifiSerialTool').each(function() {
        const thisElem = $(this);

        const connectButton = $(thisElem).find('.wifiSerialConnect');
        const disconnectButton = $(thisElem).find('.wifiSerialDisconnect');
        const setButton = $(thisElem).find('.wifiSerialSet');
        const connectedElem = $(thisElem).find('.wifiSerialConnected');
        const statusElem = $(thisElem).find('.wifiSerialStatus');
        const logElem = $(thisElem).find('.wifiSerialLog');
        const ssidElem = $(thisElem).find('.wifiSerialSsid');
        const securityElem = $(thisElem).find('.wifiSerialSecurity');
        const cipherElem = $(thisElem).find('.wifiSerialCipher');
        const passwordElem = $(thisElem).find('.wifiSerialPassword');
        const showPasswordElem = $(thisElem).find('.wifiSerialShowPassword');
        const cipherRow = $(thisElem).find('.wifiSerialCipherRow');
        const passwordRow = $(thisElem).find('.wifiSerialPasswordRow');

        const inputElems = [ssidElem, securityElem, cipherElem, passwordElem];

        if (!navigator.serial) {
            $(thisElem).find('.apiHelperBox').hide();
            $(thisElem).find('.browserError').show();
            return;
        }

        // Particle Photon/P1 (0x2b04) and Spark Core (0x1d50:0x607d)
        const filters = [
            { usbVendorId: 0x2b04 },
            { usbVendorId: 0x1d50, usbProductId: 0x607d },
        ];

        let port;
        let reader;
        let keepReading = false;
        let readDone;
        let session; // non-null while a configuration is in progress
        let secret = '';

        const setStatus = function(html, isError) {
            $(statusElem).html(html).css('color', isError ? '#c00' : '');
        };

        const log = function(s) {
            // Never show the password in the log; the device may echo it back
            if (secret) {
                s = s.split(secret).join('********');
            }
            $(logElem).append(document.createTextNode(s));
            $(logElem).scrollTop($(logElem)[0].scrollHeight);
        };

        const updateUI = function() {
            const connected = !!port;
            $(connectButton).toggle(!connected);
            $(disconnectButton).toggle(connected);
            $(connectedElem).toggle(connected);
            const busy = !!session;
            for (const e of inputElems) {
                $(e).prop('disabled', !connected || busy);
            }
            $(setButton).prop('disabled', !connected || busy);

            const security = parseInt($(securityElem).val());
            $(cipherRow).toggle(security >= 2);
            $(passwordRow).toggle(security != 0);
        };

        const send = async function(str) {
            const writer = port.writable.getWriter();
            try {
                await writer.write(new TextEncoder().encode(str));
            }
            finally {
                writer.releaseLock();
            }
        };

        const finish = function(ok, message) {
            if (!session) {
                return;
            }
            clearTimeout(session.timer);
            session = null;
            secret = '';
            setStatus(message, !ok);
            updateUI();
        };

        const startTimer = function(ms, message) {
            clearTimeout(session.timer);
            session.timer = setTimeout(function() {
                finish(false, message);
            }, ms);
        };

        const stepTimeout = 'The device stopped responding. Make sure it is in listening mode (blinking dark blue) and try again.';

        // Each trigger matches the end of the data received since the last prompt
        const triggers = [
            {   // Newer Photon/P1 firmware also offers enterprise options
                match: /Security 0=unsecured, 1=WEP, 2=WPA, 3=WPA2(, 4=WPA Enterprise, 5=WPA2 Enterprise)?:\s*$/,
                reply: function() { return $(securityElem).val(); },
            },
            {
                match: /Security Cipher 1=AES, 2=TKIP, 3=AES\+TKIP:\s*$/,
                reply: function() { return $(cipherElem).val(); },
            },
            {
                match: /SSID:\s*$/,
                reply: function() { return session.ssid; },
            },
            {
                match: /Password:\s*$/,
                reply: function() { return session.password; },
                secret: true,
            },
            {
                match: /EAP Type|Username:|Outer identity|Client certificate|Private key|Root CA/,
                abort: 'This tool does not support WPA/WPA2 Enterprise. Use the Particle CLI "particle serial wifi" command instead.',
            },
            {
                match: /(Spark|Particle) <3 you!/,
                done: true,
            },
        ];

        const handleData = async function(text) {
            log(text);
            if (!session) {
                return;
            }
            session.buffer += text;

            for (const t of triggers) {
                if (!t.match.test(session.buffer)) {
                    continue;
                }
                session.buffer = '';
                if (t.abort) {
                    finish(false, t.abort);
                }
                else if (t.done) {
                    finish(true, 'Wi-Fi credentials set. The device will now try to connect to the Wi-Fi network; ' +
                        'the RGB LED should start breathing cyan when it has connected to the Particle cloud.');
                }
                else {
                    const reply = t.reply();
                    log('\n[sent ' + (t.secret ? '********' : reply) + ']\n');
                    startTimer(t.secret ? 15000 : 10000, stepTimeout);
                    await send(reply + '\n');
                }
                break;
            }
        };

        const readLoop = async function() {
            const decoder = new TextDecoder();
            while (port.readable && keepReading) {
                reader = port.readable.getReader();
                try {
                    while (true) {
                        const { value, done } = await reader.read();
                        if (done) {
                            break;
                        }
                        if (value) {
                            await handleData(decoder.decode(value, { stream: true }));
                        }
                    }
                }
                catch(e) {
                    // Device unplugged or other read error
                    keepReading = false;
                }
                finally {
                    reader.releaseLock();
                    reader = null;
                }
            }
        };

        const closePort = async function() {
            keepReading = false;
            if (session) {
                finish(false, 'Disconnected before the operation completed.');
            }
            if (reader) {
                try { await reader.cancel(); } catch(e) {}
            }
            if (readDone) {
                await readDone;
                readDone = null;
            }
            if (port) {
                try { await port.close(); } catch(e) {}
                port = null;
            }
            updateUI();
        };

        $(connectButton).on('click', async function() {
            try {
                port = await navigator.serial.requestPort({ filters });
            }
            catch(e) {
                // User cancelled
                return;
            }
            try {
                // The baud rate is ignored for USB CDC, but the CLI uses 9600
                await port.open({ baudRate: 9600 });
            }
            catch(e) {
                port = null;
                setStatus('Unable to open the serial port. It may be in use by another program. ' + e, true);
                return;
            }
            setStatus('');
            $(logElem).text('');
            keepReading = true;
            readDone = readLoop().then(function() {
                // Loop ended, probably because the device was unplugged
                if (port && !keepReading) {
                    closePort();
                }
            });
            updateUI();
        });

        $(disconnectButton).on('click', closePort);

        navigator.serial.addEventListener('disconnect', function(e) {
            if (e.target === port) {
                setStatus('Device disconnected.', true);
                closePort();
            }
        });

        $(securityElem).on('change', updateUI);

        $(showPasswordElem).on('change', function() {
            $(passwordElem).attr('type', $(showPasswordElem).prop('checked') ? 'text' : 'password');
        });

        $(setButton).on('click', async function() {
            const ssid = $(ssidElem).val().trim();
            const security = parseInt($(securityElem).val());
            const password = $(passwordElem).val();

            if (!ssid) {
                setStatus('Please enter the SSID.', true);
                return;
            }
            if (security != 0 && !password) {
                setStatus('Please enter the Wi-Fi password.', true);
                return;
            }

            session = { ssid, password, buffer: '' };
            secret = security != 0 ? password : '';
            updateUI();
            setStatus('Waiting for the device to respond...');

            startTimer(5000, 'The device did not respond. Make sure it is in listening mode (blinking dark blue), ' +
                'then disconnect and connect again.');
            log('\n[sent w]\n');
            try {
                await send('w');
            }
            catch(e) {
                finish(false, 'Unable to write to the device. ' + e);
            }
        });

        updateUI();
    });
});
