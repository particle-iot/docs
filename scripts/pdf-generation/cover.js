'use strict';

/*
 * Generates book covers during the build, for the PDF (an HTML cover page given to wkhtmltopdf) and
 * for the EPUB (a JPEG made from the same HTML with wkhtmltoimage, which is installed with
 * wkhtmltopdf). A cover is the page title plus the Particle by Digi logo.
 *
 * Pages opt in with `cover: true` in their frontmatter. A hand-made cover in the covers directory
 * (see README.md) takes precedence for the PDF.
 */

const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const LOGO_FILE = 'images/particle-by-digi-logo-primary-4c.png';

// The PDF cover is laid out at 700 px wide and scaled with CSS zoom to fill the content area of a Letter page
// as wkhtmltopdf renders it (about 897 px wide inside its default margins, found by measurement). The EPUB
// cover image uses a 5:8 ratio.
const PDF_SIZE = { width: 700, height: 960, zoom: 1.2814 };
const EPUB_SIZE = { width: 700, height: 1120 };
const EPUB_ZOOM = 2.3; // 700 px -> about 1600 px wide, 2576 px high

let wkhtmltoimageAvailable = null;

function isWkhtmltoimageAvailable() {
  if (wkhtmltoimageAvailable === null) {
    const result = spawnSync('wkhtmltoimage', ['--version']);
    wkhtmltoimageAvailable = !result.error && result.status === 0;
  }
  return wkhtmltoimageAvailable;
}

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/*
 * Returns a standalone HTML document. The logo is inlined as a data URI so the cover doesn't depend on
 * where the HTML file is written.
 *   options.title, options.subtitle, options.assetsDir, options.size ({width, height})
 */
function coverHtml(options) {
  const size = options.size || PDF_SIZE;
  const logo = fs.readFileSync(path.join(options.assetsDir, LOGO_FILE)).toString('base64');

  // Long titles get a smaller font so they still fit in a few lines.
  const length = options.title.length;
  const titleSize = length > 40 ? 40 : (length > 24 ? 50 : 62);

  return '<!DOCTYPE html><html><head><meta charset="utf-8"><style>'
    + 'html,body{margin:0;padding:0}'
    + (size.zoom ? 'html{zoom:' + size.zoom + '}' : '')
    + 'body{width:' + size.width + 'px;height:' + size.height + 'px;font-family:Montserrat,"Helvetica Neue",Arial,sans-serif;background:#fff;color:#00334F;position:relative;overflow:hidden}'
    + '.bar{position:absolute;left:0;top:0;width:' + size.width + 'px;height:18px;background:#00AEEF}'
    + '.logo{position:absolute;left:60px;top:80px;width:360px}'
    + '.title{position:absolute;left:60px;top:' + Math.round(size.height * 0.34) + 'px;width:' + (size.width - 120) + 'px;font-size:' + titleSize + 'px;font-weight:200;line-height:1.15}'
    + '.rule{position:absolute;left:60px;top:' + Math.round(size.height * 0.34 - 28) + 'px;width:90px;height:5px;background:#00AEEF}'
    + '.subtitle{position:absolute;left:60px;bottom:110px;font-size:18px;color:#555}'
    + '.url{position:absolute;left:60px;bottom:70px;font-size:14px;letter-spacing:1px;color:#00AEEF}'
    + '</style></head><body><div class="bar"></div>'
    + '<img class="logo" src="data:image/png;base64,' + logo + '">'
    + '<div class="rule"></div>'
    + '<div class="title">' + escapeHtml(options.title) + '</div>'
    + '<div class="subtitle">' + escapeHtml(options.subtitle || 'Particle documentation') + '</div>'
    + '<div class="url">docs.particle.io</div>'
    + '</body></html>';
}

function pdfCoverHtml(options) {
  return coverHtml(Object.assign({}, options, { size: PDF_SIZE }));
}

/*
 * Renders the EPUB cover to a JPEG with wkhtmltoimage. Returns a Buffer, or null if wkhtmltoimage isn't
 * available (the EPUB is then built without a cover image).
 */
function epubCoverPng(options) {
  if (!isWkhtmltoimageAvailable()) {
    return null;
  }
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'docs-cover-'));
  try {
    const htmlPath = path.join(tmpDir, 'cover.html');
    const pngPath = path.join(tmpDir, 'cover.jpg');
    fs.writeFileSync(htmlPath, coverHtml(Object.assign({}, options, { size: EPUB_SIZE })));
    const result = spawnSync('wkhtmltoimage', [
      '--quiet', '--format', 'jpg', '--quality', '90', '--enable-local-file-access',
      '--width', String(Math.round(EPUB_SIZE.width * EPUB_ZOOM)), '--height', String(Math.round(EPUB_SIZE.height * EPUB_ZOOM)),
      '--zoom', String(EPUB_ZOOM),
      htmlPath, pngPath
    ]);
    if (result.error || !fs.existsSync(pngPath)) {
      return null;
    }
    return fs.readFileSync(pngPath);
  }
  finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

module.exports = {
  pdfCoverHtml: pdfCoverHtml,
  epubCoverPng: epubCoverPng
};
