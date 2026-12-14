// Fills in the {{cloud-api-docs}} Handlebars helper placeholders (templates/helpers/cloud-api-docs.js)
// with an expandable section showing the Cloud API documentation for the endpoint. The section is
// rendered in a single column, the same as in the JavaScript API reference.

(function () {
    'use strict';

    const C = window.CloudApiDocs;

    function setup(apiService) {
        document.querySelectorAll('div.cloud-api-docs').forEach(function (placeholder) {
            const method = placeholder.dataset.method;
            const url = placeholder.dataset.url;
            const title = placeholder.dataset.title;

            const entries = apiService.filter(e => e.type === method && e.url === url && (!title || e.title === title));
            if (!entries.length) {
                console.log('no Cloud API documentation for', method, url, title || '');
                return;
            }
            const text = entries.length === 1
                ? 'Cloud API documentation: ' + method.toUpperCase() + ' ' + url
                : 'Cloud API documentation: ' + method.toUpperCase() + ' ' + url + ' (' + entries.length + ' entries)';
            placeholder.replaceWith(C.makeDetails(entries, text));
        });
    }

    function load() {
        if (!document.querySelector('div.cloud-api-docs')) {
            return;
        }
        C.fetchJson(C.apiServiceUrl).then(setup).catch(function (e) {
            console.log('unable to load Cloud API documentation', e);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', load);
    }
    else {
        load();
    }
}());
