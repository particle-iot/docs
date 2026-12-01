'use strict';

/*
 * Builds an EPUB 3 from a page's fully-rendered (post-Handlebars) Markdown. Used by
 * scripts/pdf-generation.js for pages that set `epub: true` in their frontmatter, right alongside
 * the PDF. See README.md in this directory.
 *
 * The Markdown is converted to HTML with marked (the same version and options as the website, so
 * heading ids, and therefore in-page links, match), then split into one chapter per level 2
 * heading. Content before the first level 2 heading becomes the first chapter. The table of
 * contents lists each chapter with its level 3 headings nested below it.
 */

const fs = require('fs');
const path = require('path');
const marked = require('marked');
const cheerio = require('cheerio');
const JSZip = require('jszip');

const SITE_BASE_URL = 'https://docs.particle.io';

const IMAGE_TYPES = {
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', svg: 'image/svg+xml'
};

const HTML_ELEMENTS = new Set(('a abbr address article aside audio b bdi bdo blockquote br caption cite code col colgroup data dd del '
  + 'details dfn div dl dt em figcaption figure footer h1 h2 h3 h4 h5 h6 header hr i img ins kbd li main mark nav ol p pre q rp rt '
  + 'ruby s samp section small span strong sub summary sup table tbody td tfoot th thead time tr u ul var wbr').split(' '));

const STYLE = `body{font-family:serif;line-height:1.4}
h1,h2,h3,h4,h5{font-family:sans-serif;page-break-after:avoid}
h2{border-bottom:1px solid #999;padding-bottom:.2em}
pre{font-family:monospace;font-size:.8em;white-space:pre-wrap;word-wrap:break-word;background:#f3f3f3;border:1px solid #ddd;padding:.5em;page-break-inside:avoid}
code{font-family:monospace;font-size:.9em}
table{border-collapse:collapse;width:100%;font-size:.85em}
td,th{border:1px solid #bbb;padding:.2em .4em;vertical-align:top;word-wrap:break-word}
img{max-width:100%}
.note-common{border-left:4px solid #888;padding-left:.6em;margin:.8em 0}`;

function escapeXml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/*
 * options:
 *   title       - book title
 *   identifier  - unique id for the book, e.g. 'urn:particle:device-os-api'
 *   assetsDir   - absolute path of src/assets, to find images referenced as /assets/...
 *   cover       - optional Buffer with a JPEG cover image (see cover.js)
 * Resolves to { buffer, chapters, images, brokenLinks, missingImages }.
 */
async function buildEpub(rawMarkdown, options) {
  const title = options.title;
  const identifier = options.identifier;
  const assetsDir = options.assetsDir;

  let md = rawMarkdown.replace(/^---\n[\s\S]*?\n---\n/, '');

  // Same as the PDF: there is no JavaScript to expand collapsed sections.
  md = md.replace(/(<div[^>]*\bclass="[^"]*collapseIndent[^"]*"[^>]*)\s+style="display:\s*none"/g, '$1');

  let html = marked(md);

  // Bare e-mail addresses in angle brackets (for example inside a raw <pre>) would be parsed as tags.
  html = html.replace(/<([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+)>/g, '&lt;$1&gt;');

  const $ = cheerio.load('<body>' + html + '</body>');
  $('.buttonUpperRight, script, style, iframe, video, button, a.header-permalinks').remove();

  // Make ids unique with the same scheme as the website: the first duplicate of "x" becomes
  // "x-1", then "x-2", and so on.
  const seen = new Set();
  $('[id]').each(function(i, el) {
    const base = $(el).attr('id');
    let id = base;
    let n = 0;
    while (seen.has(id)) {
      id = base + '-' + (++n);
    }
    seen.add(id);
    $(el).attr('id', id);
  });

  // Split into chapters at each h2.
  const chapters = [{ title: title, id: 'front', nodes: [], h3: [] }];
  $('body').contents().each(function(i, node) {
    if (node.type === 'tag' && node.name === 'h2') {
      chapters.push({ title: $(node).text(), id: $(node).attr('id') || 'chapter' + chapters.length, nodes: [node], h3: [] });
      return;
    }
    const chapter = chapters[chapters.length - 1];
    if (node.type === 'tag' && node.name === 'h3') {
      chapter.h3.push({ title: $(node).text(), id: $(node).attr('id') });
    }
    chapter.nodes.push(node);
  });
  chapters.forEach(function(chapter, i) {
    chapter.file = 'ch' + String(i).padStart(3, '0') + '.xhtml';
  });
  // An empty front chapter (the usual case, when the page starts with its h1 and then an h2) is dropped.
  const hasContent = chapters[0].nodes.some(node => node.type === 'tag' || (node.data || '').trim());
  if (!hasContent) {
    chapters.shift();
  }

  // Map every id to the chapter file it ends up in, for rewriting in-page links.
  const idToFile = {};
  chapters.forEach(function(chapter) {
    chapter.nodes.forEach(function(node) {
      if (node.type !== 'tag') {
        return;
      }
      if (node.attribs && node.attribs.id) {
        idToFile[node.attribs.id] = chapter.file;
      }
      $(node).find('[id]').each(function(j, el) {
        idToFile[el.attribs.id] = chapter.file;
      });
    });
  });

  const images = new Map(); // path inside the EPUB -> Buffer
  let brokenLinks = 0;
  let missingImages = 0;

  function chapterXhtml(chapter) {
    const $c = cheerio.load('<div id="chapter-root"></div>');
    const root = $c('#chapter-root');
    chapter.nodes.forEach(node => root.append($(node).clone()));

    root.find('a[href]').each(function(i, a) {
      // Quotes, backslashes and spaces (typos in some source links) make an invalid URL.
      const href = $c(a).attr('href').trim().replace(/"/g, '%22').replace(/\\/g, '%5C').replace(/\s/g, '%20');
      $c(a).attr('href', href);
      if (href.startsWith('#')) {
        const file = idToFile[href.slice(1)];
        if (file) {
          $c(a).attr('href', (file === chapter.file ? '' : file) + href);
        }
        else {
          brokenLinks++;
          $c(a).removeAttr('href');
        }
      }
      else if (href.startsWith('/')) {
        $c(a).attr('href', SITE_BASE_URL + href);
      }
      else if (!/^[a-z][a-z0-9+.-]*:/i.test(href)) {
        // Relative link (./x, ../x or x): the site's content is all addressed from the root.
        $c(a).attr('href', SITE_BASE_URL + '/' + href.replace(/^(\.\.?\/)+/, ''));
      }
    });

    root.find('img').each(function(i, img) {
      const m = ($c(img).attr('src') || '').match(/^\/assets\/(.+?)(\?.*)?$/);
      if (m) {
        const file = path.join(assetsDir, decodeURIComponent(m[1]));
        if (fs.existsSync(file) && IMAGE_TYPES[path.extname(file).slice(1).toLowerCase()]) {
          const name = 'images/' + m[1].replace(/[^A-Za-z0-9._-]/g, '_');
          images.set(name, fs.readFileSync(file));
          $c(img).attr('src', name).removeAttr('srcset');
          if (!$c(img).attr('alt')) {
            $c(img).attr('alt', '');
          }
          return;
        }
      }
      // Anything we can't embed (missing file, remote image) is dropped rather than left as a dead link.
      missingImages++;
      $c(img).remove();
    });
    root.find('source').remove();

    // Remove what XHTML or a reader without JavaScript doesn't support: event handlers (the site's
    // zoomable images, collapsible sections), presentational attributes and form-like leftovers.
    root.find('*').each(function(i, el) {
      Object.keys(el.attribs || {}).forEach(function(name) {
        if (/^on/i.test(name) || ['align', 'valign', 'border', 'cellpadding', 'cellspacing', 'width', 'height', 'bgcolor', 'nowrap'].indexOf(name) >= 0) {
          $c(el).removeAttr(name);
        }
      });
    });
    root.find('img').css('cursor', '');

    // Text such as std::vector<bool> that was written without escaping is parsed as an unknown element,
    // which isn't valid XHTML. Show it as the text it was meant to be.
    root.find('*').toArray().reverse().forEach(function(el) {
      if (el.name && !HTML_ELEMENTS.has(el.name)) {
        $c(el).replaceWith('&lt;' + el.name + '&gt;' + $c(el).html() + '&lt;/' + el.name + '&gt;');
      }
    });

    // EPUB content must be well-formed XHTML. Serialise the existing DOM in XML mode (void elements such as
    // <hr> and <br> self-close); re-parsing the HTML in XML mode instead would nest everything after them.
    const VOID = 'area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr';
    const inner = $c.xml(root)
      .replace(new RegExp('<(' + VOID + ')\\b([^>]*?)(?<!/)>', 'gi'), '<$1$2/>')
      .replace(/&nbsp;/g, '&#160;');

    return '<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n'
      + '<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="en"><head>'
      + '<meta charset="utf-8"/><title>' + escapeXml(chapter.title) + '</title>'
      + '<link rel="stylesheet" type="text/css" href="style.css"/></head><body>' + inner + '</body></html>';
  }

  const zip = new JSZip();
  // The mimetype entry must be first and stored uncompressed.
  zip.file('mimetype', 'application/epub+zip', { compression: 'STORE' });
  zip.file('META-INF/container.xml', '<?xml version="1.0"?>'
    + '<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles>'
    + '<rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>');
  zip.file('OEBPS/style.css', STYLE);
  if (options.cover) {
    zip.file('OEBPS/images/cover.jpg', options.cover);
    zip.file('OEBPS/cover.xhtml', '<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n'
      + '<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="en"><head><meta charset="utf-8"/>'
      + '<title>Cover</title><style>body{margin:0;text-align:center}img{max-width:100%;max-height:100%}</style></head>'
      + '<body epub:type="cover"><img src="images/cover.jpg" alt="' + escapeXml(title) + '"/></body></html>');
  }

  chapters.forEach(chapter => zip.file('OEBPS/' + chapter.file, chapterXhtml(chapter)));
  images.forEach((buffer, name) => zip.file('OEBPS/' + name, buffer));

  // EPUB 3 navigation document: chapters with their h3 sections nested below.
  let nav = '<ol>';
  chapters.forEach(function(chapter) {
    nav += '<li><a href="' + chapter.file + '">' + escapeXml(chapter.title) + '</a>';
    if (chapter.h3.length) {
      nav += '<ol>' + chapter.h3.map(h => '<li><a href="' + chapter.file + '#' + escapeXml(h.id) + '">' + escapeXml(h.title) + '</a></li>').join('') + '</ol>';
    }
    nav += '</li>';
  });
  nav += '</ol>';
  zip.file('OEBPS/nav.xhtml', '<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n'
    + '<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>Contents</title></head>'
    + '<body><nav epub:type="toc" id="toc"><h1>Contents</h1>' + nav + '</nav>'
    + (options.cover ? '<nav epub:type="landmarks" hidden="hidden"><ol><li><a epub:type="cover" href="cover.xhtml">Cover</a></li></ol></nav>' : '')
    + '</body></html>');

  // EPUB 2 style table of contents, for older readers.
  const ncx = chapters.map((chapter, i) => '<navPoint id="n' + (i + 1) + '" playOrder="' + (i + 1) + '"><navLabel><text>'
    + escapeXml(chapter.title) + '</text></navLabel><content src="' + chapter.file + '"/></navPoint>').join('');
  zip.file('OEBPS/toc.ncx', '<?xml version="1.0" encoding="utf-8"?>'
    + '<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1"><head><meta name="dtb:uid" content="' + escapeXml(identifier) + '"/></head>'
    + '<docTitle><text>' + escapeXml(title) + '</text></docTitle><navMap>' + ncx + '</navMap></ncx>');

  let manifest = '<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>'
    + '<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>'
    + '<item id="css" href="style.css" media-type="text/css"/>';
  let spine = '';
  if (options.cover) {
    manifest += '<item id="cover-image" href="images/cover.jpg" media-type="image/jpeg" properties="cover-image"/>'
      + '<item id="cover" href="cover.xhtml" media-type="application/xhtml+xml"/>';
    spine += '<itemref idref="cover"/>';
  }
  chapters.forEach(function(chapter, i) {
    manifest += '<item id="c' + i + '" href="' + chapter.file + '" media-type="application/xhtml+xml"/>';
    spine += '<itemref idref="c' + i + '"/>';
  });
  let imageIndex = 0;
  images.forEach(function(buffer, name) {
    manifest += '<item id="i' + (imageIndex++) + '" href="' + name + '" media-type="' + IMAGE_TYPES[path.extname(name).slice(1).toLowerCase()] + '"/>';
  });

  // The modified date is the one thing that would otherwise differ between otherwise identical builds.
  const modified = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
  zip.file('OEBPS/content.opf', '<?xml version="1.0" encoding="utf-8"?>'
    + '<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="uid">'
    + '<metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="uid">' + escapeXml(identifier) + '</dc:identifier>'
    + '<dc:title>' + escapeXml(title) + '</dc:title><dc:language>en</dc:language><dc:creator>Particle</dc:creator>'
    + '<meta property="dcterms:modified">' + modified + '</meta>'
    + (options.cover ? '<meta name="cover" content="cover-image"/>' : '') + '</metadata>'
    + '<manifest>' + manifest + '</manifest><spine toc="ncx">' + spine + '</spine></package>');

  const buffer = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE', compressionOptions: { level: 9 } });

  return { buffer: buffer, chapters: chapters.length, images: images.size, brokenLinks: brokenLinks, missingImages: missingImages };
}

module.exports = { buildEpub: buildEpub };
