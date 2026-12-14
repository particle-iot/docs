// Adds a "Try this API against my account" link to the Cloud API reference entries that have a section
// in a getting started guide (the "guide" list of the rows in api-mapping.json). The guide section has
// an interactive example that makes the call using the signed in user's account.

(function () {
    'use strict';

    const mappingUrl = '/assets/files/api-mapping.json';

    function entryKey(type, url, title) {
        return type + ' ' + url + ' | ' + title;
    }

    // The heading (permalink-header) before the definition has the entry title
    function titleFor(pre) {
        let e = pre.previousElementSibling;
        while (e) {
            if (/^H[1-6]$/.test(e.tagName)) {
                return e.textContent.trim();
            }
            e = e.previousElementSibling;
        }
        return null;
    }

    function setup(mapping) {
        const byKey = {};
        for (const row of mapping.mappings) {
            if (row.guide && row.guide.length) {
                const a = row.apiService;
                byKey[entryKey(a.type, a.url, a.title)] = row.guide;
            }
        }

        document.querySelectorAll('pre.api-definition').forEach(function (pre) {
            const m = pre.textContent.trim().match(/^(\S+)\s+(\S+)$/);
            const title = titleFor(pre);
            if (!m || !title) {
                return;
            }
            const guide = byKey[entryKey(m[1].toLowerCase(), m[2], title)];
            if (!guide) {
                return;
            }

            const div = document.createElement('div');
            div.className = 'api-guide-link';
            for (const g of guide) {
                const a = document.createElement('a');
                a.className = 'api-try-button';
                a.href = g.page + '#' + g.anchor;
                a.textContent = 'Try this API against my account';
                a.title = 'Open "' + g.title + '" in the Cloud API getting started guide';
                div.appendChild(a);
            }
            pre.parentNode.insertBefore(div, pre.nextSibling);
        });
    }

    function load() {
        fetch(mappingUrl).then(r => r.json()).then(setup).catch(function (e) {
            console.log('unable to load the Cloud API getting started links', e);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', load);
    }
    else {
        load();
    }
}());
