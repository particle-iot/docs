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

    const mappingUrl = '/assets/files/api-mapping.json';
    const apiServiceUrl = '/assets/files/api-service.json';

    function el(tag, attrs, children) {
        const e = document.createElement(tag);
        for (const k of Object.keys(attrs || {})) {
            if (k === 'text') {
                e.textContent = attrs[k];
            }
            else if (k === 'html') {
                // Only used for the apidoc description/field HTML, which is generated from our own source
                e.innerHTML = attrs[k];
            }
            else {
                e.setAttribute(k, attrs[k]);
            }
        }
        for (const c of children || []) {
            e.appendChild(c);
        }
        return e;
    }

    function fieldList(title, fields, cssClass) {
        if (!fields || !fields.length) {
            return null;
        }
        const ul = el('ul', { class: 'api-attributes ' + cssClass, 'data-title': title });
        for (const f of fields) {
            const field = el('div', { class: 'api-field' });
            field.appendChild(document.createTextNode(f.field));
            if (f.optional === false && cssClass !== 'api-response') {
                field.appendChild(el('span', { class: 'field-required', text: 'REQUIRED' }));
            }
            const type = f.allowedValues ? f.allowedValues.join(',') : f.type;
            field.appendChild(el('small', { text: type || '' }));
            const li = el('li', {}, [
                field,
                el('div', { class: 'field-desc', html: f.description || '&mdash;' })
            ]);
            ul.appendChild(li);

            if (f.nestedParams && f.nestedParams.length) {
                const nested = el('ul', { class: 'nested-params' });
                for (const n of f.nestedParams) {
                    nested.appendChild(el('li', { class: 'nested-param' }, [
                        el('div', { class: 'api-field' }, [
                            document.createTextNode(n.field),
                            el('small', { text: n.type || '' })
                        ]),
                        el('div', { class: 'field-desc', html: n.description || '&mdash;' })
                    ]));
                }
                ul.appendChild(el('li', { class: 'nested-wrapper' }, [nested]));
            }
        }
        return ul;
    }

    // Fields are grouped by name: { Parameter: [...] }, { Header: [...] }, and so on
    function flatten(fields) {
        if (!fields) {
            return [];
        }
        return Object.keys(fields).reduce((a, k) => a.concat(fields[k]), []);
    }

    function codeBlock(defaultTitle, ex, cssClass) {
        const title = (ex.content && ex.title && ex.content.indexOf(ex.title) === 0) ? defaultTitle : (ex.title || defaultTitle);
        const code = el('code', { class: 'prettyprint lang-' + (ex.type || 'none'), text: ex.content });
        return el('pre', { class: 'api-code ' + cssClass, 'data-title': title }, [code]);
    }

    // Text first (definition, description, attributes), then the code examples
    function renderEntry(e) {
        const root = el('div', { class: 'js-cloud-api-entry' });

        // Not a heading element, so it does not show up in the page's side navigation
        root.appendChild(el('div', { class: 'js-cloud-api-title', role: 'heading', 'aria-level': '4', text: e.title }));
        root.appendChild(el('pre', { class: 'api-code api-definition', 'data-title': 'Definition' }, [
            el('code', { class: 'prettyprint lang-json', text: e.type.toUpperCase() + ' ' + e.url })
        ]));

        if (e.description) {
            root.appendChild(el('div', { class: 'js-cloud-api-description', html: e.description }));
        }

        const lists = [
            fieldList('Request Headers', flatten(e.header && e.header.fields), 'api-header'),
            e.permission && e.permission.length
                ? fieldList('Required Scope', e.permission.map(p => ({ field: p.name, optional: true, description: '' })), 'api-header')
                : null,
            fieldList('Request URL Parameters', flatten(e.parameter && e.parameter.fields), 'api-request'),
            fieldList('Query Parameters', e.query, 'api-request'),
            fieldList('Request Attributes', e.body, 'api-request'),
            fieldList('Response Attributes', flatten(e.success && e.success.fields), 'api-response'),
            fieldList('Error Attributes', flatten(e.error && e.error.fields), 'api-response'),
        ];
        for (const l of lists) {
            if (l) {
                root.appendChild(l);
            }
        }

        for (const ex of e.examples || []) {
            root.appendChild(codeBlock('Example Request', ex, 'api-request-example'));
        }
        for (const ex of (e.success && e.success.examples) || []) {
            root.appendChild(codeBlock('Example Response', ex, 'api-response-example'));
        }
        for (const ex of (e.error && e.error.examples) || []) {
            root.appendChild(codeBlock('Example Error', ex, 'api-response-example'));
        }
        return root;
    }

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
            apiByKey[e.type + ' ' + e.url + ' | ' + e.title] = e;
        }

        // JS method name -> api-service entries
        const byMethod = {};
        for (const row of mapping.mappings) {
            if (row.apiService.file !== 'api-service.json') {
                continue;
            }
            const a = row.apiService;
            const entry = apiByKey[a.type + ' ' + a.url + ' | ' + a.title];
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

            const details = el('details', { class: 'js-cloud-api' });
            const summary = el('summary', { text: 'Cloud API documentation' + (list.length > 1 ? ' (' + list.length + ' endpoints)' : '') });
            details.appendChild(summary);

            const body = el('div', { class: 'js-cloud-api-body' });
            const hints = list.filter(l => l.match !== 'exact');
            if (hints.length) {
                const notes = Array.from(new Set(hints.map(h => h.note).filter(Boolean)));
                const text = notes.length
                    ? notes.join(' ')
                    : 'This method can make several of the calls below; the options you pass determine which one is used.';
                body.appendChild(el('p', { class: 'js-cloud-api-note', text: text }));
            }
            for (const l of list) {
                body.appendChild(renderEntry(l.entry));
            }
            details.appendChild(body);

            // Syntax highlight when first opened; the code blocks are not in the page at load
            details.addEventListener('toggle', function () {
                if (details.open && !details.dataset.pretty && window.prettyPrint) {
                    details.dataset.pretty = '1';
                    window.prettyPrint();
                }
            });

            section.parent.insertBefore(details, section.next);
        }
    }

    function load() {
        Promise.all([
            fetch(mappingUrl).then(r => r.json()),
            fetch(apiServiceUrl).then(r => r.json())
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
