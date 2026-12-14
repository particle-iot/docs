var Handlebars = require('handlebars');

/*
Inserts an expandable section with the Cloud API documentation (from generated/api-service.json) for one
endpoint, rendered in a single column. Useful in guides that are mostly hand-written Markdown. The page
must include the script definition (front matter): includeDefinitions: [cloud-api-docs]

Usage:

{{cloud-api-docs method="get" url="/v1/devices"}}
{{cloud-api-docs method="get" url="/v1/diagnostics/:deviceId/last" title="Get last known device vitals"}}

method and url identify the apidoc entry (as in the Cloud API reference definition, for example GET /v1/devices).
Several entries can share a method and url (for example PUT /v1/devices/:deviceId), in which case title is
required to choose one; if omitted, all matching entries are shown.

The helper only writes a placeholder; src/assets/js/cloud-api-docs-embed.js fills it in when the page loads.
For the reverse link from the Cloud API reference, add the section to the "guide" list of the entry in
generated/api-mapping.json (scripts/api-mapping-check.js flags helpers that are not in the mapping).
*/
module.exports = function (options) {
	var hash = (options && options.hash) || {};
	if (!hash.method || !hash.url) {
		throw new Error('cloud-api-docs requires method and url');
	}

	var attrs = 'data-method="' + Handlebars.Utils.escapeExpression(String(hash.method).toLowerCase()) + '"' +
		' data-url="' + Handlebars.Utils.escapeExpression(hash.url) + '"';
	if (hash.title) {
		attrs += ' data-title="' + Handlebars.Utils.escapeExpression(hash.title) + '"';
	}

	// Blank lines so that Markdown treats this as an HTML block
	return new Handlebars.SafeString('\n<div class="cloud-api-docs" ' + attrs + '></div>\n');
};
