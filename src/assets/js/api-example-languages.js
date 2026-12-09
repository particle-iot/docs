// Selectable example language for the Cloud API reference (/reference/cloud-apis/api/).
//
// The Cloud API reference examples are written as curl commands (apidoc @apiExample). At page load this
// converts each curl request example into JavaScript (fetch) and Python (requests) and adds a small
// language selector to the example. The selected language is remembered in localStorage and applied to
// every example on the page. Response examples are not changed.
//
// Examples that are not plain curl commands (for example a `particle publish` CLI example) or that use
// curl options the converter does not understand are left as curl only, with no selector.
//
// To add a language, add an entry to `generators` (and a display name to `languages`).
//
// Also usable from other scripts: window.ApiExampleLanguages.enhance(rootElement)

(function () {
    'use strict';

    const storageKey = 'apiExampleLanguage';

    // Display name, prettify language, generator
    const languages = [
        { id: 'curl', name: 'curl', lang: 'bash' },
        { id: 'javascript', name: 'JavaScript', lang: 'js' },
        { id: 'python', name: 'Python', lang: 'py' }
    ];

    // ---------------------------------------------------------------------------------------------
    // Parsing curl commands
    // ---------------------------------------------------------------------------------------------

    // Splits a shell string into words, handling single quotes, double quotes and backslash escapes.
    // Returns null on unbalanced quotes. Newlines are whitespace.
    function tokenize(s) {
        const out = [];
        let cur = null;
        let i = 0;
        while (i < s.length) {
            const c = s[i];
            if (/\s/.test(c)) {
                if (cur !== null) {
                    out.push(cur);
                    cur = null;
                }
                i++;
                continue;
            }
            if (cur === null) {
                cur = '';
            }
            if (c === "'") {
                const j = s.indexOf("'", i + 1);
                if (j < 0) {
                    return null;
                }
                cur += s.slice(i + 1, j);
                i = j + 1;
            }
            else if (c === '"') {
                i++;
                while (i < s.length && s[i] !== '"') {
                    if (s[i] === '\\' && i + 1 < s.length && '"\\$`'.indexOf(s[i + 1]) >= 0) {
                        cur += s[i + 1];
                        i += 2;
                    }
                    else {
                        cur += s[i++];
                    }
                }
                if (i >= s.length) {
                    return null;
                }
                i++;
            }
            else if (c === '\\') {
                cur += s[i + 1] || '';
                i += 2;
            }
            else {
                cur += c;
                i++;
            }
        }
        if (cur !== null) {
            out.push(cur);
        }
        return out;
    }

    const ignoredFlags = ['-s', '--silent', '-S', '--show-error', '-L', '--location', '-i', '--include', '-v', '--verbose', '-k', '--insecure'];
    const dataFlags = ['-d', '--data', '--data-raw', '--data-binary', '--data-ascii'];

    // Parses the tokens of one curl command (without the leading curl). Returns null if unsupported.
    function parseCurl(tokens) {
        const req = { url: null, method: null, headers: [], data: [], forms: [], user: null };
        for (let i = 0; i < tokens.length; i++) {
            const t = tokens[i];
            const next = () => tokens[++i];
            if (t === '-X' || t === '--request') {
                req.method = (next() || '').toUpperCase();
            }
            else if (t === '-H' || t === '--header') {
                const h = next() || '';
                const idx = h.indexOf(':');
                if (idx < 0) {
                    return null;
                }
                req.headers.push([h.slice(0, idx).trim(), h.slice(idx + 1).trim()]);
            }
            else if (dataFlags.indexOf(t) >= 0) {
                req.data.push(next());
            }
            else if (t === '-F' || t === '--form') {
                req.forms.push(next());
            }
            else if (t === '-u' || t === '--user') {
                req.user = next();
            }
            else if (ignoredFlags.indexOf(t) >= 0) {
                // no effect on the request
            }
            else if (t[0] === '-') {
                return null; // unsupported option
            }
            else if (req.url === null) {
                req.url = t;
            }
            else {
                return null;
            }
        }
        if (!req.url || req.headers.some(h => !h[1] && h[0] === '') || req.data.some(d => d === undefined) || req.forms.some(f => f === undefined)) {
            return null;
        }
        if (req.data.length && req.forms.length) {
            return null;
        }
        if (!req.method) {
            req.method = (req.data.length || req.forms.length) ? 'POST' : 'GET';
        }
        return req;
    }

    // Parses the full text of an example. Returns {comments: [], requests: []} or null if the example is
    // not a curl command we can convert.
    function parseExample(text) {
        // A backslash-newline before '&' continues a long URL, otherwise it is a space between arguments
        const lines = text.replace(/\\\r?\n(?=&)/g, '').replace(/\\\r?\n/g, ' ').split(/\r?\n/);
        const comments = [];
        let start = 0;
        for (; start < lines.length; start++) {
            const line = lines[start].trim();
            if (/^(\$\s*)?curl\b/.test(line)) {
                break;
            }
            if (line.startsWith('#')) {
                comments.push(line.replace(/^#\s?/, ''));
            }
            else if (line !== '') {
                return null;
            }
        }
        if (start >= lines.length) {
            return null;
        }
        const tokens = tokenize(lines.slice(start).join('\n'));
        if (!tokens) {
            return null;
        }

        // Split into commands at "$ curl" (or the leading "curl")
        const commands = [];
        let cur = null;
        for (let i = 0; i < tokens.length; i++) {
            const t = tokens[i];
            if (t === '$' && tokens[i + 1] === 'curl') {
                cur = [];
                commands.push(cur);
                i++;
            }
            else if (t === 'curl' && cur === null) {
                cur = [];
                commands.push(cur);
            }
            else if (cur === null) {
                return null;
            }
            else {
                cur.push(t);
            }
        }
        const requests = [];
        for (const c of commands) {
            const req = parseCurl(c);
            if (!req) {
                return null;
            }
            requests.push(req);
        }
        return requests.length ? { comments, requests } : null;
    }

    // ---------------------------------------------------------------------------------------------
    // Common helpers
    // ---------------------------------------------------------------------------------------------

    function header(req, name) {
        const h = req.headers.find(x => x[0].toLowerCase() === name.toLowerCase());
        return h ? h[1] : null;
    }

    function isJsonContentType(req) {
        return /json/i.test(header(req, 'Content-Type') || '');
    }

    // The request body: {kind: 'none'|'json'|'urlencoded'|'raw'|'file'|'form', ...}
    function bodyOf(req) {
        if (req.forms.length) {
            const fields = [];
            const files = [];
            for (const f of req.forms) {
                const idx = f.indexOf('=');
                if (idx < 0) {
                    return null;
                }
                const key = f.slice(0, idx);
                const rest = f.slice(idx + 1);
                if (rest.startsWith('@')) {
                    const parts = rest.slice(1).split(';');
                    const file = { key: key, path: parts[0], filename: parts[0].split('/').pop(), type: null };
                    for (const p of parts.slice(1)) {
                        if (p.startsWith('filename=')) {
                            file.filename = p.slice(9);
                        }
                        else if (p.startsWith('type=')) {
                            file.type = p.slice(5);
                        }
                    }
                    files.push(file);
                }
                else {
                    fields.push([key, rest]);
                }
            }
            return { kind: 'form', fields, files };
        }
        if (!req.data.length) {
            return { kind: 'none' };
        }
        if (req.data.length === 1 && req.data[0].startsWith('@')) {
            return { kind: 'file', path: req.data[0].slice(1) };
        }
        const joined = req.data.join('&');
        const trimmed = joined.trim();
        if (isJsonContentType(req) || trimmed.startsWith('{') || trimmed.startsWith('[')) {
            try {
                return { kind: 'json', value: JSON.parse(joined) };
            }
            catch (e) {
                return { kind: 'raw', text: joined };
            }
        }
        const pairs = joined.split('&').map(p => {
            const idx = p.indexOf('=');
            return idx < 0 ? [p, ''] : [p.slice(0, idx), p.slice(idx + 1)];
        });
        return { kind: 'urlencoded', pairs };
    }

    function hasDuplicateKeys(pairs) {
        return new Set(pairs.map(p => p[0])).size !== pairs.length;
    }

    const tokenPlaceholder = ':access_token';

    function splitBasic(user) {
        const idx = user.indexOf(':');
        return idx < 0 ? [user, ''] : [user.slice(0, idx), user.slice(idx + 1)];
    }

    // Combines the pieces from each request into one script
    function assemble(parts, comments, commentPrefix) {
        const imports = [];
        const decls = [];
        const bodies = [];
        for (const p of parts) {
            for (const i of p.imports) {
                if (imports.indexOf(i) < 0) {
                    imports.push(i);
                }
            }
            for (const d of p.decls) {
                if (decls.indexOf(d) < 0) {
                    decls.push(d);
                }
            }
            bodies.push(p.body);
        }
        let out = '';
        if (comments.length) {
            out += comments.map(c => commentPrefix + ' ' + c).join('\n') + '\n\n';
        }
        if (imports.length) {
            out += imports.join('\n') + '\n\n';
        }
        if (decls.length) {
            out += decls.join('\n') + '\n\n';
        }
        out += bodies.join('\n\n');
        return out + '\n';
    }

    // ---------------------------------------------------------------------------------------------
    // JavaScript (fetch)
    // ---------------------------------------------------------------------------------------------

    function jsStr(s) {
        return "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'";
    }

    function jsTemplate(s) {
        return '`' + s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${') + '`';
    }

    function jsHeaderValue(v, part) {
        if (v.indexOf(tokenPlaceholder) >= 0) {
            part.decls.push("const ACCESS_TOKEN = 'your-access-token';");
            return jsTemplate(v).replace(tokenPlaceholder, '${ACCESS_TOKEN}');
        }
        return jsStr(v);
    }

    function indentTail(s, indent) {
        return s.split('\n').map((l, i) => i ? indent + l : l).join('\n');
    }

    function generateJavaScript(req, index, count) {
        const part = { imports: [], decls: [], body: '' };
        const suffix = count > 1 ? String(index + 1) : '';
        const body = bodyOf(req);
        if (!body) {
            return null;
        }
        const headers = req.headers.filter(h => h[0].toLowerCase() !== 'content-type' || body.kind !== 'form').map(h => [h[0], jsHeaderValue(h[1], part)]);
        if (req.user) {
            const u = splitBasic(req.user);
            headers.push(['Authorization', "'Basic ' + btoa(" + jsStr(u[0] + ':' + u[1]) + ')']);
        }

        const pre = [];
        let bodyExpr = null;
        switch (body.kind) {
            case 'json':
                bodyExpr = 'JSON.stringify(' + indentTail(JSON.stringify(body.value, null, 2), '  ') + ')';
                break;
            case 'raw':
                bodyExpr = jsStr(body.text);
                break;
            case 'file':
                part.imports.push("import fs from 'fs';");
                bodyExpr = 'fs.readFileSync(' + jsStr(body.path) + ')';
                break;
            case 'urlencoded':
                if (hasDuplicateKeys(body.pairs)) {
                    bodyExpr = 'new URLSearchParams([\n' + body.pairs.map(p => '    [' + jsStr(p[0]) + ', ' + jsStr(p[1]) + ']').join(',\n') + '\n  ])';
                }
                else {
                    bodyExpr = 'new URLSearchParams({\n' + body.pairs.map(p => '    ' + jsStr(p[0]) + ': ' + jsStr(p[1])).join(',\n') + '\n  })';
                }
                break;
            case 'form':
                if (body.files.length) {
                    part.imports.push("import fs from 'fs';");
                }
                pre.push('const form' + suffix + ' = new FormData();');
                for (const f of body.fields) {
                    pre.push('form' + suffix + '.append(' + jsStr(f[0]) + ', ' + jsStr(f[1]) + ');');
                }
                for (const f of body.files) {
                    const blob = 'new Blob([fs.readFileSync(' + jsStr(f.path) + ')]' + (f.type ? ', { type: ' + jsStr(f.type) + ' }' : '') + ')';
                    pre.push('form' + suffix + '.append(' + jsStr(f.key) + ', ' + blob + ', ' + jsStr(f.filename) + ');');
                }
                bodyExpr = 'form' + suffix;
                break;
        }

        const opts = [];
        if (req.method !== 'GET') {
            opts.push('  method: ' + jsStr(req.method));
        }
        if (headers.length) {
            opts.push('  headers: {\n' + headers.map(h => '    ' + jsStr(h[0]) + ': ' + h[1]).join(',\n') + '\n  }');
        }
        if (bodyExpr) {
            opts.push('  body: ' + bodyExpr);
        }

        let code = pre.length ? pre.join('\n') + '\n\n' : '';
        code += 'const response' + suffix + ' = await fetch(' + jsStr(req.url) + (opts.length ? ', {\n' + opts.join(',\n') + '\n}' : '') + ');\n';
        code += 'const data' + suffix + ' = await response' + suffix + '.json();\n';
        code += 'console.log(data' + suffix + ');';
        part.body = code;
        return part;
    }

    // ---------------------------------------------------------------------------------------------
    // Python (requests)
    // ---------------------------------------------------------------------------------------------

    function pyStr(s) {
        return "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'";
    }

    function pyLiteral(v, level) {
        const pad = '    '.repeat(level + 1);
        const end = '    '.repeat(level);
        if (v === null) {
            return 'None';
        }
        if (typeof v === 'boolean') {
            return v ? 'True' : 'False';
        }
        if (typeof v === 'number') {
            return String(v);
        }
        if (typeof v === 'string') {
            return JSON.stringify(v);
        }
        if (Array.isArray(v)) {
            if (!v.length) {
                return '[]';
            }
            return '[\n' + v.map(x => pad + pyLiteral(x, level + 1)).join(',\n') + ',\n' + end + ']';
        }
        const keys = Object.keys(v);
        if (!keys.length) {
            return '{}';
        }
        return '{\n' + keys.map(k => pad + JSON.stringify(k) + ': ' + pyLiteral(v[k], level + 1)).join(',\n') + ',\n' + end + '}';
    }

    function generatePython(req, index, count) {
        const part = { imports: ['import requests'], decls: [], body: '' };
        const suffix = count > 1 ? String(index + 1) : '';
        const body = bodyOf(req);
        if (!body) {
            return null;
        }
        const headers = req.headers.filter(h => {
            const n = h[0].toLowerCase();
            // requests sets the content type for json=, data= (urlencoded) and files=
            return n !== 'content-type' || body.kind === 'file' || body.kind === 'raw';
        }).map(h => {
            if (h[1].indexOf(tokenPlaceholder) >= 0) {
                part.decls.push("ACCESS_TOKEN = 'your-access-token'");
                return [h[0], 'f' + pyStr(h[1].replace(/[{}]/g, m => m + m).replace(tokenPlaceholder, '{ACCESS_TOKEN}'))];
            }
            return [h[0], pyStr(h[1])];
        });

        const args = [];
        args.push('    ' + pyStr(req.url));
        if (headers.length) {
            args.push('    headers={\n' + headers.map(h => '        ' + pyStr(h[0]) + ': ' + h[1]).join(',\n') + ',\n    }');
        }
        if (req.user) {
            const u = splitBasic(req.user);
            args.push('    auth=(' + pyStr(u[0]) + ', ' + pyStr(u[1]) + ')');
        }
        switch (body.kind) {
            case 'json':
                args.push('    json=' + pyLiteral(body.value, 1));
                break;
            case 'raw':
                args.push('    data=' + pyStr(body.text));
                break;
            case 'file':
                args.push('    data=open(' + pyStr(body.path) + ", 'rb')");
                break;
            case 'urlencoded':
                if (hasDuplicateKeys(body.pairs)) {
                    args.push('    data=[\n' + body.pairs.map(p => '        (' + pyStr(p[0]) + ', ' + pyStr(p[1]) + ')').join(',\n') + ',\n    ]');
                }
                else {
                    args.push('    data={\n' + body.pairs.map(p => '        ' + pyStr(p[0]) + ': ' + pyStr(p[1])).join(',\n') + ',\n    }');
                }
                break;
            case 'form':
                if (body.fields.length) {
                    args.push('    data={\n' + body.fields.map(f => '        ' + pyStr(f[0]) + ': ' + pyStr(f[1])).join(',\n') + ',\n    }');
                }
                if (body.files.length) {
                    args.push('    files={\n' + body.files.map(f => {
                        const tuple = [pyStr(f.filename), 'open(' + pyStr(f.path) + ", 'rb')"];
                        if (f.type) {
                            tuple.push(pyStr(f.type));
                        }
                        return '        ' + pyStr(f.key) + ': (' + tuple.join(', ') + ')';
                    }).join(',\n') + ',\n    }');
                }
                break;
        }

        const verbs = ['get', 'post', 'put', 'delete', 'patch', 'head'];
        const method = req.method.toLowerCase();
        let call;
        if (verbs.indexOf(method) >= 0) {
            call = 'requests.' + method + '(\n' + args.join(',\n') + ',\n)';
        }
        else {
            call = 'requests.request(\n    ' + pyStr(req.method) + ',\n' + args.join(',\n') + ',\n)';
        }
        part.body = 'response' + suffix + ' = ' + call + '\nprint(response' + suffix + '.json())';
        return part;
    }

    // ---------------------------------------------------------------------------------------------
    // Conversion
    // ---------------------------------------------------------------------------------------------

    function convert(parsed, language) {
        const gen = language === 'javascript' ? generateJavaScript : generatePython;
        const parts = [];
        for (let i = 0; i < parsed.requests.length; i++) {
            const p = gen(parsed.requests[i], i, parsed.requests.length);
            if (!p) {
                return null;
            }
            parts.push(p);
        }
        return assemble(parts, parsed.comments, language === 'javascript' ? '//' : '#');
    }

    // Returns {curl: text, javascript: text, python: text}, or null if the curl text can't be converted
    function convertAll(curlText) {
        const parsed = parseExample(curlText);
        if (!parsed) {
            return null;
        }
        const javascript = convert(parsed, 'javascript');
        const python = convert(parsed, 'python');
        if (javascript === null || python === null) {
            return null;
        }
        return { curl: curlText, javascript, python };
    }

    // ---------------------------------------------------------------------------------------------
    // Page integration
    // ---------------------------------------------------------------------------------------------

    function getSelected() {
        try {
            const id = window.localStorage.getItem(storageKey);
            if (languages.some(l => l.id === id)) {
                return id;
            }
        }
        catch (e) {
            // localStorage not available
        }
        return 'curl';
    }

    function saveSelected(id) {
        try {
            window.localStorage.setItem(storageKey, id);
        }
        catch (e) {
            // localStorage not available
        }
    }

    function highlight(text, lang) {
        if (window.PR && window.PR.prettyPrintOne) {
            const escaped = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            return window.PR.prettyPrintOne(escaped, lang);
        }
        return null;
    }

    function show(pre, id) {
        const code = pre.querySelector('code');
        const state = pre._apiLang;
        if (!code || !state) {
            return;
        }
        if (state.html[id] === undefined) {
            state.html[id] = id === 'curl' ? state.originalHtml : highlight(state.text[id], languages.find(l => l.id === id).lang);
        }
        if (state.html[id] === null) {
            code.textContent = state.text[id];
        }
        else {
            code.innerHTML = state.html[id];
        }
        state.current = id;
        pre.querySelectorAll('.api-lang-button').forEach(b => {
            b.setAttribute('aria-pressed', b.dataset.language === id ? 'true' : 'false');
        });
    }

    function showAll(id) {
        document.querySelectorAll('pre.api-code.api-lang-enabled').forEach(pre => show(pre, id));
    }

    function enhanceBlock(pre) {
        if (pre.classList.contains('api-lang-enabled')) {
            return;
        }
        const code = pre.querySelector('code');
        if (!code) {
            return;
        }
        const text = convertAll(code.textContent);
        if (!text) {
            return;
        }
        pre._apiLang = { text, html: {}, originalHtml: code.innerHTML, current: 'curl' };
        pre.classList.add('api-lang-enabled');

        const group = document.createElement('span');
        group.className = 'api-lang-tabs';
        group.setAttribute('role', 'group');
        group.setAttribute('aria-label', 'Example language');
        for (const l of languages) {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'api-lang-button';
            b.dataset.language = l.id;
            b.textContent = l.name;
            b.setAttribute('aria-pressed', l.id === 'curl' ? 'true' : 'false');
            b.addEventListener('click', function () {
                saveSelected(l.id);
                showAll(l.id);
            });
            group.appendChild(b);
        }
        pre.insertBefore(group, code);
    }

    function enhance(root) {
        (root || document).querySelectorAll('pre.api-request-example').forEach(enhanceBlock);
        const id = getSelected();
        if (id !== 'curl') {
            (root || document).querySelectorAll('pre.api-code.api-lang-enabled').forEach(pre => show(pre, id));
        }
    }

    window.ApiExampleLanguages = { enhance, convertAll, parseExample };

    function start() {
        enhance(document);
    }

    // Wait until the page's own syntax highlighting has run so the curl blocks are in their final form
    if (document.readyState === 'complete') {
        start();
    }
    else {
        window.addEventListener('load', start);
    }
}());
