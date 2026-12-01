'use strict';

/*
 * Generates datasheet PDFs as part of the normal Metalsmith build, instead of via the
 * separate `npm run pdf-generation` gulp task.
 *
 * The old gulpfile (scripts/pdf-generation/pdf-generation-gulpfile.js) read the datasheet
 * Markdown straight off disk and then had to reimplement, with regular expressions, most of
 * what the real Handlebars helpers already do for the website (imageOverlay, box, since,
 * note, ...). This version instead hooks into the Metalsmith pipeline itself and reuses the
 * fully-rendered Markdown that Metalsmith already produces for the website, so none of that
 * duplication is necessary.
 *
 * This module exports two plugins that get installed around the existing `inPlace`
 * (Handlebars) step in scripts/metalsmith.js:
 *
 *   preRender  - installed immediately BEFORE `inPlace`. For every file matching the
 *                configured patterns, clones the file and flags the clone with
 *                `pdf-generation: true`. `inPlace` then renders the clone right alongside
 *                the real page, so helpers/conditionals that key off `pdf-generation` (e.g.
 *                `{{#unless pdf-generation}}...{{/unless}}`, used to hide the web-only
 *                "Download PDF" button) render correctly for the PDF version without any
 *                PDF-specific post-processing.
 *
 *   postRender - installed immediately AFTER `inPlace`. Pulls the fully-rendered Markdown
 *                back out of each clone, removes the clone from `files` (so it never reaches
 *                markdown()/layouts()/permalinks() and doesn't turn into a stray page on the
 *                website), and - if the rendered Markdown changed since the last build and
 *                wkhtmltopdf is installed - regenerates that datasheet's PDF.
 *
 * PDFs are only generated on the first build in a process. Subsequent rebuilds (for example
 * when a file changes while the dev server is running) skip PDF generation entirely.
 *
 * A hash of each file's rendered Markdown is kept in hashes.json so unchanged datasheets
 * are skipped on the next build. If wkhtmltopdf isn't installed, PDF generation is skipped
 * entirely (the website build itself is unaffected either way).
 */

const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { execFileSync, spawnSync } = require('child_process');
const minimatch = require('minimatch');
const less = require('less');
const postcss = require('postcss');
const autoprefixer = require('autoprefixer');
const marked = require('marked');
const epub = require('./pdf-generation/epub.js');
const cover = require('./pdf-generation/cover.js');

// Marks the flag set on a cloned file's metadata, and checked by content authors via
// {{#unless pdf-generation}}...{{/unless}} to hide web-only sections from the PDF.
const PDF_FLAG_KEY = 'pdf-generation';

// The clone always ends in .md so it's picked up by inPlace's `**/*.md` pattern exactly like
// a normal page. postRender() deletes every file with this suffix before markdown() runs.
const CLONE_SUFFIX = '.pdf-source.md';

const SITE_BASE_URL = 'https://docs.particle.io';

let wkhtmltopdfAvailable = null;

// PDFs are only generated on the initial build. When running the dev server with file watching,
// Metalsmith re-runs the pipeline on every change, and regenerating PDFs each time is slow.
// preRender() only creates the clones on the first run, so postRender() has nothing to do after that.
let firstLoad = true;

function isWkhtmltopdfAvailable() {
  if (wkhtmltopdfAvailable === null) {
    const result = spawnSync('wkhtmltopdf', ['--version']);
    wkhtmltopdfAvailable = !result.error && result.status === 0;
    if (!wkhtmltopdfAvailable) {
      console.log('pdf-generation: wkhtmltopdf is not installed on this machine, skipping datasheet PDF generation');
    }
  }
  return wkhtmltopdfAvailable;
}

function matchesPatterns(file, patterns) {
  return patterns.some(pattern => minimatch(file, pattern));
}

function cloneKeyFor(file) {
  return file.slice(0, -'.md'.length) + CLONE_SUFFIX;
}

function originalKeyFor(cloneKey) {
  return cloneKey.slice(0, -CLONE_SUFFIX.length) + '.md';
}

/*
 * Install just before `.use(inPlace(...))` in scripts/metalsmith.js.
 */
function preRender(options) {
  const patterns = options.patterns || [];

  return function(files, metalsmith, done) {
    if (!firstLoad) {
      return done();
    }
    firstLoad = false;

    if (!isWkhtmltopdfAvailable()) {
      return done();
    }

    Object.keys(files).forEach(function(file) {
      if (!file.endsWith('.md') || !matchesPatterns(file, patterns)) {
        return;
      }

      // Shallow copy so the clone renders with its own `pdf-generation` flag without
      // disturbing the original file object, which still needs to render normally for
      // the website in this same inPlace pass.
      const source = files[file];
      const clone = Object.assign({}, source);
      clone.contents = Buffer.from(source.contents);
      clone[PDF_FLAG_KEY] = true;
      files[cloneKeyFor(file)] = clone;
    });

    done();
  };
}

/*
 * Install just after `.use(inPlace(...))` in scripts/metalsmith.js.
 */
function postRender(options) {
  const patterns = options.patterns || [];

  return function(files, metalsmith, done) {
    const candidates = [];

    Object.keys(files).forEach(function(file) {
      if (!file.endsWith(CLONE_SUFFIX)) {
        return;
      }

      const originalKey = originalKeyFor(file);
      const clone = files[file];

      // Always remove the clone - it must never reach markdown()/layouts()/permalinks(),
      // whether or not it ends up being used to generate a PDF below.
      delete files[file];

      if (matchesPatterns(originalKey, patterns)) {
        candidates.push({
          originalKey: originalKey,
          contents: clone.contents.toString('utf8'),
          // Frontmatter `title:`, carried onto the clone along with the rest of the file's
          // metadata in preRender() - used for the PDF's footer, below.
          title: clone.title || '',
          // Optional frontmatter `pdf-filename:` overrides the output name (default is the .md basename),
          // for pages whose basename isn't unique, such as firmware.md or cli.md.
          pdfName: clone['pdf-filename'] || '',
          // Optional frontmatter `epub: true` also builds an EPUB (see pdf-generation/epub.js).
          epub: clone.epub === true || clone.epub === 'true',
          // Optional frontmatter `cover: true` generates a cover (title and logo) for the PDF and EPUB.
          cover: clone.cover === true || clone.cover === 'true'
        });
      }
    });

    if (candidates.length === 0 || !isWkhtmltopdfAvailable()) {
      return done();
    }

    generatePdfs(candidates, files, options).then(() => done(), done);
  };
}

async function generatePdfs(candidates, files, options) {
  const hashesFile = options.hashesFile;
  const distribDir = options.distribDir;
  const distribAssetPrefix = options.distribAssetPrefix;
  const coversDir = options.coversDir;
  const stylesEntry = options.stylesEntry;
  const xslFile = options.xslFile;
  const assetsFileUrl = 'file://' + options.assetsDir;

  const existingHashes = loadHashes(hashesFile);
  const newHashes = {};
  const css = await compileCss(stylesEntry);
  const coversDirExists = fs.existsSync(coversDir);

  fs.mkdirSync(distribDir, { recursive: true });
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'docs-pdf-generation-'));

  let generated = 0;
  let unchanged = 0;
  let failed = 0;

  try {
    for (const candidate of candidates) {
      const basename = candidate.pdfName || path.basename(candidate.originalKey, '.md');
      const hash = crypto.createHash('md5').update(candidate.contents).digest('hex');
      const pdfPath = path.join(distribDir, basename + '.pdf');
      const assetKey = distribAssetPrefix + '/' + basename + '.pdf';

      const epubPath = path.join(distribDir, basename + '.epub');
      const epubAssetKey = distribAssetPrefix + '/' + basename + '.epub';

      if (existingHashes[candidate.originalKey] === hash && fs.existsSync(pdfPath) && (!candidate.epub || fs.existsSync(epubPath))) {
        newHashes[candidate.originalKey] = hash;
        unchanged++;
        continue;
      }

      try {
        const html = markdownToPdfHtml(candidate.contents, css, assetsFileUrl);
        const htmlPath = path.join(tmpDir, basename + '.html');
        fs.writeFileSync(htmlPath, html);

        let coverPath = path.join(coversDir, basename + '.html');
        let hasCover = fs.existsSync(coverPath);
        let generatedCover = false;
        if (!hasCover && candidate.cover) {
          // No hand-made cover: generate one from the title and the logo.
          fs.writeFileSync((coverPath = path.join(tmpDir, basename + '-cover.html')), cover.pdfCoverHtml({ title: candidate.title || basename, assetsDir: options.assetsDir }));
          hasCover = true;
          generatedCover = true;
        }
        if (!hasCover && !candidate.cover && coversDirExists) {
          console.warn('pdf-generation: no cover found for ' + basename + ' datasheet (' + coverPath + ')');
        }

        const args = [
          '--enable-local-file-access', '--dpi', '300',
          // Page footer: the datasheet's title (from its Metalsmith/frontmatter metadata) on
          // the left, page number on the right. Global options (given before any cover/toc/
          // page object below) apply to every page of the generated PDF.
          '--footer-left', candidate.title,
          '--footer-right', '[page]',
          '--footer-font-size', '8'
        ];
        if (hasCover) {
          args.push('cover', coverPath);
          if (generatedCover) {
            // Page options after an object apply to just that object: no footer on the cover page.
            args.push('--footer-left', ' ', '--footer-right', ' ');
          }
        }
        args.push('toc', '--xsl-style-sheet', xslFile);
        args.push(htmlPath, pdfPath);

        console.log('pdf-generation: generating ' + basename + '.pdf');
        execFileSync('wkhtmltopdf', args, { stdio: ['ignore', 'ignore', 'inherit'] });

        files[assetKey] = {
          contents: fs.readFileSync(pdfPath),
          mode: '0644',
          stats: fs.statSync(pdfPath)
        };

        if (candidate.epub) {
          console.log('pdf-generation: generating ' + basename + '.epub');
          const result = await epub.buildEpub(candidate.contents, {
            title: candidate.title || basename,
            identifier: 'urn:particle:docs:' + basename,
            assetsDir: options.assetsDir,
            cover: candidate.cover ? cover.epubCoverPng({ title: candidate.title || basename, assetsDir: options.assetsDir }) : null
          });
          if (result.brokenLinks || result.missingImages) {
            console.warn('pdf-generation: ' + basename + '.epub: ' + result.brokenLinks + ' broken in-page links removed, '
              + result.missingImages + ' images skipped');
          }
          fs.writeFileSync(epubPath, result.buffer);
          files[epubAssetKey] = {
            contents: result.buffer,
            mode: '0644',
            stats: fs.statSync(epubPath)
          };
        }

        newHashes[candidate.originalKey] = hash;
        generated++;
      }
      catch (err) {
        // Leave the hash out so this datasheet is retried on the next build.
        failed++;
        console.error('pdf-generation: failed to generate ' + basename + '.pdf: ' + err.message);
      }
    }
  }
  finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  saveHashes(hashesFile, newHashes);

  console.log('pdf-generation: ' + generated + ' generated, ' + unchanged + ' unchanged, ' + failed + ' failed');
}

/*
 * Turns the fully Handlebars-rendered datasheet Markdown into a standalone HTML document
 * ready for wkhtmltopdf.
 */
function markdownToPdfHtml(rawMarkdown, css, assetsFileUrl) {
  let md = rawMarkdown;

  // Anything actually embedded into the page - <img src>, <source srcset>, and Markdown image
  // syntax - needs to resolve to a real file at generation time so wkhtmltopdf can render it
  // into the PDF, so point those specifically at the real assets directory on disk (no need to
  // copy the assets directory anywhere first, since --enable-local-file-access is set below).
  md = md.replace(/((?:src|srcset)=")\/assets\//g, '$1' + assetsFileUrl + '/');
  md = md.replace(/(!\[[^\]]*\]\()\/assets\//g, '$1' + assetsFileUrl + '/');

  // Everything else pointing at a site-relative path - other reference pages, but also plain
  // links to /assets/... files like certification documents or pinout PDFs - is a link meant
  // to be followed later, quite possibly on a different machine than the one that generated
  // this PDF, so (unlike the embeds above) those need to keep pointing at the live website
  // rather than a local file that won't exist there.
  md = md.replace(/\]\(\//g, '](' + SITE_BASE_URL + '/');
  md = md.replace(/(href=")\//g, '$1' + SITE_BASE_URL + '/');

  // The {{collapse}} helper wraps optional/expandable content (e.g. "Show pin details") in a
  // div that's hidden by default and only revealed by front-end JS that isn't loaded here.
  // There's no interactivity in a PDF, so just show that content unconditionally.
  md = md.replace(/(<div[^>]*\bclass="[^"]*collapseIndent[^"]*"[^>]*)\s+style="display:\s*none"/g, '$1');

  let html = marked(md);

  // Catch any remaining relative "./..." hrefs the same way.
  html = html.replace(/href="\./g, 'href="' + SITE_BASE_URL);

  return '<!DOCTYPE html><html><head><meta charset="utf-8">'
    + '<style>' + css + '</style></head><body>' + html + '</body></html>';
}

function compileCss(entryFile) {
  const source = fs.readFileSync(entryFile, 'utf8');
  return less.render(source, { filename: entryFile }).then(function(output) {
    return postcss([autoprefixer({ overrideBrowserslist: ['Safari >= 6'] })])
      .process(output.css, { from: undefined })
      .then(result => result.css);
  });
}

function loadHashes(hashesFile) {
  try {
    return JSON.parse(fs.readFileSync(hashesFile, 'utf8'));
  }
  catch (e) {
    return {};
  }
}

function saveHashes(hashesFile, hashes) {
  const sorted = {};
  Object.keys(hashes).sort().forEach(function(key) {
    sorted[key] = hashes[key];
  });
  fs.writeFileSync(hashesFile, JSON.stringify(sorted, null, 2) + '\n');
}

module.exports = {
  preRender: preRender,
  postRender: postRender
};
