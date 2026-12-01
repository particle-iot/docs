// Insert a download button
// Usage:
// {{downloadButton url="/assets/pdfs/datasheets/argon-datasheet.pdf"}}
//
// Optional epubUrl adds a second "Download EPUB" button next to the first:
// {{downloadButton url="/assets/pdfs/datasheets/device-os-api.pdf" epubUrl="/assets/pdfs/datasheets/device-os-api.epub"}}
var Handlebars = require('handlebars');
module.exports = function(context) {
	var html = '';
	
	var url = context.hash.url;
	
	var title = 'Download';
	if (context.hash.title) {
		title = context.hash.title;
	}
	else
	if (url.endsWith('pdf')) {
		title = 'Download PDF';
	}
	
	html += '</p><div class="buttonUpperRight">';
	
	html += '<a href="' + url + '" class="button downloadButton';
	
	if (context.hash.cssClass) {
		html += ' ' + context.hash.cssClass;
	}
	
	if (context.hash.style) {
		html += '" style="' + context.hash.style;
	}
	
	html += '">' + title + '</a>';
	
	if (context.hash.epubUrl) {
		html += ' <a href="' + context.hash.epubUrl + '" class="button downloadButton">Download EPUB</a>';
	}
	
	html += '</div><p>'
	
	if (context.hash.style) {
		html += 'style="' + context.hash.style + '" ';
	}

	
	return new Handlebars.SafeString(html);
}
