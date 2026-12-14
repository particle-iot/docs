// Augments the Particle API JS reference (/reference/cloud-apis/javascript/) at page load.
//
// Each JS method that maps to Cloud API (api-service.json) entries gets a disclosure triangle at the
// bottom of its section. Expanding it shows the Cloud API documentation for that endpoint, in a single
// column (text first, then the code examples) instead of the three-column layout of the Cloud API reference.
//
// Data:
//   /assets/files/api-mapping.json  JS method -> api-service entries (generated/api-mapping.json)
//   /assets/files/api-service.json  the Cloud API documentation (apidoc output)

(function () {
    'use strict';

    const C = window.CloudApiDocs;

    // The entry for a method runs from its h3 up to the next h3/h2 (or the end of the content)
    function findSections() {
        const sections = {};
        const content = document.querySelector('.content');
        if (!content) {
            return sections;
        }
        const children = Array.from(content.children);

        // The intro has example headings (login, createUser, ...) that share names with methods, so
        // only use the generated method reference after the "Detailed reference" heading
        let start = children.findIndex(c => c.tagName === 'H2' && c.textContent.trim().toLowerCase() === 'detailed reference');
        if (start < 0) {
            start = 0;
        }
        for (let ii = start; ii < children.length; ii++) {
            if (children[ii].tagName !== 'H3') {
                continue;
            }
            // The id may have been generated from the heading text
            const name = children[ii].textContent.trim();
            let next = null;
            for (let jj = ii + 1; jj < children.length; jj++) {
                if (/^H[123]$/.test(children[jj].tagName)) {
                    next = children[jj];
                    break;
                }
            }
            if (!sections[name]) {
                sections[name] = { heading: children[ii], next: next, parent: content };
            }
        }
        return sections;
    }

    function setup(mapping, apiService) {
        const apiByKey = {};
        for (const e of apiService) {
            apiByKey[C.entryKey(e)] = e;
        }

        // JS method name -> api-service entries
        const byMethod = {};
        for (const row of mapping.mappings) {
            if (row.apiService.file !== 'api-service.json') {
                continue;
            }
            const a = row.apiService;
            const entry = apiByKey[C.entryKey(a)];
            if (!entry) {
                continue;
            }
            for (const j of row.javascript) {
                if (!byMethod[j.method]) {
                    byMethod[j.method] = [];
                }
                byMethod[j.method].push({ entry: entry, match: j.match, note: j.note });
            }
        }

        const sections = findSections();
        for (const method of Object.keys(byMethod)) {
            const section = sections[method];
            if (!section) {
                continue;
            }
            const list = byMethod[method];

            const hints = list.filter(l => l.match !== 'exact');
            let note = null;
            if (hints.length) {
                const notes = Array.from(new Set(hints.map(h => h.note).filter(Boolean)));
                note = notes.length
                    ? notes.join(' ')
                    : 'This method can make several of the calls below; the options you pass determine which one is used.';
            }
            const details = C.makeDetails(list.map(l => l.entry),
                'Cloud API documentation' + (list.length > 1 ? ' (' + list.length + ' endpoints)' : ''), note);

            section.parent.insertBefore(details, section.next);
        }
    }

    function load() {
        Promise.all([
            C.fetchJson(C.mappingUrl),
            C.fetchJson(C.apiServiceUrl)
        ]).then(function (results) {
            setup(results[0], results[1]);
        }).catch(function (e) {
            console.log('unable to load Cloud API documentation for the JavaScript reference', e);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', load);
    }
    else {
        load();
    }
}());
