// Shared by the pages that embed Cloud API documentation (api-service.json, the apidoc output) as an
// expandable section: the JavaScript API reference (js-api-cloud-docs.js) and Cloud API pages that use
// the {{cloud-api-docs}} Handlebars helper (cloud-api-docs-embed.js).
//
// Renders an entry in a single column (text followed by the code examples), not the 3-column layout used
// in the Cloud API reference itself.

(function () {
    'use strict';

    const apiServiceUrl = '/assets/files/api-service.json';
    const mappingUrl = '/assets/files/api-mapping.json';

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

    // Unique key for an api-service entry, same format as the identifiers in api-mapping.json
    function entryKey(e) {
        return e.type + ' ' + e.url + ' | ' + e.title;
    }

    // Builds the <details> disclosure for a list of entries. note is optional text shown above the first entry.
    function makeDetails(entries, summaryText, note) {
        const details = el('details', { class: 'js-cloud-api' });
        details.appendChild(el('summary', { text: summaryText }));

        const body = el('div', { class: 'js-cloud-api-body' });
        if (note) {
            body.appendChild(el('p', { class: 'js-cloud-api-note', text: note }));
        }
        for (const e of entries) {
            body.appendChild(renderEntry(e));
        }
        details.appendChild(body);

        // Syntax highlight when first opened; the code blocks are not in the page at load
        details.addEventListener('toggle', function () {
            if (details.open && !details.dataset.pretty) {
                details.dataset.pretty = '1';
                if (window.ApiExampleLanguages) {
                    window.ApiExampleLanguages.enhance(details);
                }
                if (window.prettyPrint) {
                    window.prettyPrint();
                }
            }
        });
        return details;
    }

    function fetchJson(url) {
        return fetch(url).then(r => r.json());
    }

    window.CloudApiDocs = {
        apiServiceUrl, mappingUrl, el, renderEntry, entryKey, makeDetails, fetchJson
    };
}());
