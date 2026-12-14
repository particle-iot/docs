/*
 * Generate the documentation website using the Metalsmith generator.
 *
 * Metalsmith reads all files in the source directory and passes an object of files through a set of plugins.
 * Each key in the files object is a path and the value is an object with many properties.
 * The contents properties has the contents of the file as a Buffer.
 * The frontmatter (stuff between --- at the top of the file) is added as additional properties.
 * When all the plugins are done running, the files object is written to the destination directory.
 * That's it!
 *
 * Instead of using update-api.sh, now just clone api-service, api-service-libraries, and particle-api-js
 * into the directory above docs, so all three projects are peers. If the directories exist they will
 * be used to rebuild the generate documentation. If not, the saved version of the digested docs will be
 * used, so the private source does not need to be accessed during a normal build, but the build will
 * still have all of the content that would normally be there.
 */
'use strict';

var Metalsmith = require('metalsmith');
var markdown = require('metalsmith-markdown');
var layouts = require('metalsmith-layouts');
var serve = require('metalsmith-serve');
var moveUp = require('metalsmith-move-up');
var less = require('metalsmith-less');
var ignore = require('metalsmith-ignore');
var permalinks = require('metalsmith-permalinks');
var cleanCSS = require('metalsmith-clean-css');
var compress = require('metalsmith-gzip');
var paths = require('metalsmith-paths');
var partials = require('metalsmith-register-partials');
var helpers = require('metalsmith-register-helpers');
var deviceFeatureFlags = require('./device_feature_flags');
var planLimits = require('./planLimits');
var redirects = require('./redirects');
var copy = require('metalsmith-copy');
var fork = require('./fork');
var fixLinks = require('./fixLinks');
var inPlace = require('metalsmith-in-place');
var watch = require('metalsmith-watch');
var headerIds = require('./header-ids');
var fileMetadata = require('metalsmith-filemetadata');
var msIf = require('metalsmith-if');
var canonical = require('metalsmith-canonical');
var precompile = require('./precompile');
var apidoc = require('./apidoc');
var insertFragment = require('./insert_fragment');
var javascriptDocsPreprocess = require('./javascript_docs_preprocess');
var apiMappingCheck = require('./api-mapping-check');
var git = require('git-rev');
var path = require('path');
var fs = require('fs');
var sitemap = require('./sitemap.js');
var buildZip = require('./buildZip.js');
var carriersUpdate = require('./carriers-update/carriers-update.js');
var pinmapDiagram = require('./pinmap-diagram/pinmap-diagram.js');
var worldMapBuild = require('./world-map/world-map-build.js');
var trackerSchema = require('./tracker-schema.js');
var deviceOsApi = require('./device-os-api.js');
var libraries = require('./libraries.js');
var deviceRestoreInfo = require('./device-restore-info.js');
const navMenuGenerator = require('./nav_menu_generator.js').metalsmith;
const pinInfoGenerator = require('./pininfo-generator.js').metalsmith;
const systemVersion = require('./system-version.js');
const sharedBlurb = require('./shared-blurb.js');
const updateShared = require('./update-shared.js');
const setupFirmware = require('./setup-firmware.js');
const troubleshooting = require('./troubleshooting.js').metalsmith;
const autoInclude = require('./auto-include.js').metalsmith;
const postman = require('./postman.js').metalsmith;
const copyFiles = require('./copy-files.js').metalsmith;
const pdfGeneration = require('./pdf-generation.js');

var handlebars = require('handlebars');
var prettify = require('prettify');
prettify.register(handlebars);

//disable autolinking
function noop() { }
noop.exec = noop;
var marked = require('marked');
marked.InlineLexer.rules.gfm.url = noop;

// marked turns <email@example.com> autolinks into randomized HTML entities (mangling).
// Node 20+ legacy url.parse() reports a truthy host for those mangled mailto: hrefs where
// Node 16 reported '', which made metalsmith-markdown add target="_blank" rel="noopener noreferrer"
// to them. Strip those attributes so the output is the same as on older Node versions.
// metalsmith-markdown assigns its module-private renderer onto the options object passed in,
// which is the only way to get a reference to it.
var markdownOptions = {};
markdown(markdownOptions);
var markdownLink = markdownOptions.renderer.link;
markdownOptions.renderer.link = function (href, title, text) {
  var out = markdownLink.call(this, href, title, text);
  if (href.indexOf('mailto:&#') === 0) {
    out = out.replace(' target="_blank" rel="noopener noreferrer"', '');
  }
  return out;
};

var environment;

var gitBranch;

// Datasheet-style pages that should also be built into a downloadable PDF (see pdf-generation.js).
// Paths are matched against the file's path within the pipeline, e.g. 'reference/datasheets/b-series/boron-datasheet.md'.
var pdfGenerationOptions = {
  patterns: [
    'reference/datasheets/**/*.md',
    'reference/technical-advisory-notices/*.md',
    // Guides and references that suit offline reading. Set `pdf-filename:` in the frontmatter
    // when the .md basename isn't unique, and add a {{downloadButton}} to the page.
    'getting-started/logic-ledger/logic.md',
    'getting-started/hardware/cellular-overview.md',
    'getting-started/developer-tools/workbench.md',
    'getting-started/device-os/*.md',
    'getting-started/cloud/ota-updates.md',
    'getting-started/cloud/device-claiming.md',
    'hardware/best-practices/watchdog-timers.md',
    'hardware/certification/antenna.md',
    'hardware/certification/certification-documents.md',
    'hardware/power/power-supply-guide.md',
    'firmware/low-power/*.md',
    'firmware/tracker-edge/tracker-edge-api-reference.md',
    'firmware/tracker-edge/monitor-edge-api-reference.md',
    'reference/developer-tools/cli.md',
    'reference/cloud-apis/api.md',
    'reference/cloud-apis/webhooks.md',
    'reference/cloud-apis/authentication.md',
    'reference/device-os/firmware.md',
    'reference/device-os/bluetooth-le.md',
    'reference/discontinued/software/firmware-core.md',
    'reference/discontinued/software/firmware-xenon.md'
  ],
  hashesFile: path.join(__dirname, 'pdf-generation/hashes.json'),
  distribDir: path.join(__dirname, '../src/assets/pdfs/datasheets'),
  distribAssetPrefix: 'assets/pdfs/datasheets',
  coversDir: path.join(__dirname, '../src/content/reference/datasheets/covers'),
  stylesEntry: path.join(__dirname, 'pdf-generation/styles/datasheets.less'),
  xslFile: path.join(__dirname, 'pdf-generation/styles/toc.xsl'),
  assetsDir: path.join(__dirname, '../src/assets')
};

var generateSearch = process.env.SEARCH_INDEX !== '0';

var noScripts = false;

// When true, the early build steps that generate files that are committed to GitHub (src/assets/files/versionInfo.json,
// pinInfo.json, carriers, pinmap diagrams, world maps, shared blurbs, datasheet PDFs, etc.) are run. When false (the
// default, and what CI uses) those steps are skipped and the previously committed versions are used. The metalsmith
// markdown to HTML generation always runs.
//    npm start                 generate, build, and serve with interactive updates (generate is the default)
//    npm run build             CI-style build: use the committed generated files
//    npm run build-generate    generate, then build
//    npm run start-no-generate interactive server using the committed generated files
var generate = false;

exports.metalsmith = function () {
  function removeEmptyTokens(token) {
    if (token.length > 0) {
      return token;
    }
  };
  var metalsmith = Metalsmith(__dirname)
    .concurrency(100)
    .source('../src')
    .destination('../build')
    // Convert assets/less/style.less to assets/css/style.css
    // Put new styles in a .less file in assets/less and include it in style.less
    .use(less({
      pattern: '**/less/style.less',
      useDynamicSourceMap: true
    }))
    // Don't copy the styless partials to the build folder
    // Add other patterns of files that should not be copied
    .use(ignore([
      '**/less/*.less',
      'content/languages/**/*',
      'assets/images/**/*.ai'
    ]))
    .use(buildZip({
        dirs: [
          'assets/files/app-notes/',
          'assets/files/projects/',
        ]
    }))
    .use(msIf(
      generate,
      trackerSchema({
        dir: '../src/assets/files/tracker/',
        officialSchema: 'tracker-edge.json',     // This is the source of the generated files
        defaultSchema: 'default-schema.json',    // This is generated
        fragments: [
          'engine-schema',
          'test-schema'
        ]
    })))
    .use(msIf(
      generate,
      systemVersion({
      })))
    .use(msIf(
      generate,
      pinInfoGenerator(
      )))
    .use(msIf(
        generate,
        function(files, metalsmith, done) {
        carriersUpdate.doUpdate(__dirname, files);
        done();
      }))
    .use(msIf(
        generate,
        function(files, metalsmith, done) {
            pinmapDiagram.metalsmith(files, metalsmith, done, {
              topDir: path.normalize(path.join(__dirname, '..')),
              pinInfo: path.normalize(path.join(__dirname, '..', 'src', 'assets', 'files', 'pinInfo.json')),
            });
        }))
    .use(msIf(
      generate,
      copyFiles({
        sourceTopDir: '..',
        destTopDir: '../src',
        copy: [
          {
            sourceDir: 'node_modules/particle-api-js/dist',
            destDir: 'assets/js',
            files: ['particle.min.js', 'particle.min.js.map'],
          }
        ],
      })
    ))
    // Generate static world maps (see scripts/world-map/maps.js) into src/assets/images/maps and the build
    .use(msIf(generate, worldMapBuild({ sourceDir: '../src', formats: ['svg', 'png'] })))
    .use(troubleshooting({
        sourceDir: '../src',
        jsonFile: 'assets/files/troubleshooting.json',
        searchIndexFile: 'assets/files/troubleshootingSearch.json',
        redirectsFile: '../config/redirects.json',
        ticketFormsFile: 'assets/files/ticketForms.json',
        pagesCsv: '../config/troubleshootingPages.csv',
      }))
        // Minify CSS
    .use(cleanCSS({
      files: '**/*.css'
    }))
    // Auto-generate documentation from the API using comments formatted in the apidoc format
    .use(
      apidoc({
        destFile: 'content/reference/cloud-apis/api.md',
        apis: [
          {
            src: '../../api-service/',
            config: '../../api-service/apidoc.json',
            includeFilters: ['.*[vV]iews[^.]*\\.js$', 'lib/AccessTokenController.js']
          },
          {
            src: '../../api-service-libraries/',
            config: '../../api-service/apidoc.json',
            includeFilters: ['.*Controller\\.js$']
          },
        ]
      })
    )
    .use(postman({
      apiServiceSourceDir: '../../api-service/',
      postmanBuiltFile: '../../api-service/apidoc/particle_api.postman_collection.json',
      postmanGeneratedFile: '../generated/particle_api.postman_collection.json',
      assetPath: 'assets/files/particle_api.postman_collection.json',
    }))
    .use(deviceRestoreInfo({
      sourceDir: '../src',
      inputFile: 'assets/files/deviceRestore.json'
    }))
    // Auto-generate documentation for the Javascript client library
    .use(insertFragment({
      destFile: 'content/reference/cloud-apis/javascript.md',
      srcFile: '../../particle-api-js/docs/api.md',
      fragment: 'GENERATED_JAVASCRIPT_DOCS',
      preprocess: javascriptDocsPreprocess,
    }))
    // Flag entries in generated/api-mapping.json that no longer match the generated API files
    .use(apiMappingCheck())
    // Make all files in this directory available to any Handlebar template
    // Use partials like this: {{> arrows}}
    .use(partials({
      directory: '../templates/partials'
    }))
    // Add properties to files that match the pattern
    .use(fileMetadata([
      { pattern: 'content/**/*.md', metadata: {
          assets: '/assets',
          branch: gitBranch,
          noIndex: (gitBranch == 'staging' || gitBranch == 'prerelease'),
          noScripts: noScripts,
          srcLocal: path.join(__dirname, '../src') } }
    ]))
    .use(msIf(
      environment === 'development',
      fileMetadata([
        { pattern: 'content/**/*.md', metadata: { development: true } },
        { pattern: '**/*.hbs', metadata: { development: true } }
      ])
    ))
    // Handlebar templates for use in the front-end JS code
    .use(precompile({
      directory: '../templates/precompile',
      dest: 'assets/js/precompiled.js',
      knownHelpers: {
        'each': true,
        'if': true
      }
    }))
    // Copy src/content/llms.txt to the top level of the build directory
    .use(copy({
      pattern: 'content/llms.txt',
      transform: function (file) {
        return path.basename(file);
      },
      move: true
    }))
    // Move files like contents/reference/firmware.md to reference/firmware.md
    .use(moveUp(['content/**/*']))
    // Add a path key to each file, with sub-keys base, dir, ext, name
    .use(paths())
    // Handlebar helpers to use in any Handlebar template
    // Use helpers like this: {{ reset-button }}
    // Note that the last parameter to the helper will be a context object with the file metadata in context.data.root
    .use(helpers({
      directory: '../templates/helpers'
    }))
    .use(planLimits({
      config: '../src/assets/files/environment.json'
    }))
    .use(deviceOsApi({
      contentDir: '../src/content',
      sources: [
        'reference/device-os/firmware.md'
      ],
      outputDir: 'reference/device-os/api',
      cardMapping: '../config/card_mapping.json',
      redirects: '../config/redirects.json'
    }))
    .use(libraries({
      sourceDir: '../src/assets/files/libraries',
      searchIndex: '../build/assets/files/librarySearch.json',
      contentDir: '../src/content',
      redirects: '../config/redirects.json'
    }))
    .use(navMenuGenerator({
      contentDir: '../src/content',
    }))
    .use(msIf(generate, sharedBlurb({
      contentDir: '../src/content',
      config: '../config/sharedBlurbs.json'
    })))
    .use(msIf(generate, updateShared({
      contentDir: '../src/content',
      config: '../config'
    })))
    .use(msIf(generate, setupFirmware({
      contentDir: '../src/content',
      filesDir: '../src/assets/files',
      sources: [
        'troubleshooting/connectivity/cloud-debug.md',
      ],
    })))
    .use(autoInclude({
    }))
    // Duplicate files that have the devices frontmatter set and make one copy for each device
    // The original file will be replaced by a redirect link
    .use(fork({
      key: 'devices',
      redirectTemplate: '../templates/redirector.html.hbs'
    }))
    // Fix previous / next links when a page doesn't exist for a specific device
    .use(fixLinks({
      key: 'devices'
    }))
    // For files that have the devices key set, add a bunch of properties like has-wifi, has-cellular
    // Use them in Handlebar templates like this:
    // {{#if has-wifi}}Connect to Wi-Fi{{/if}}
    .use(deviceFeatureFlags({
      config: '../config/device_features.json'
    }))
    .use(sitemap({
      contentDir: '../src/content',
      config: '../config/sitemap.json',
      output: '../build/sitemap.xml',
      troubleshooting: '../src/assets/files/troubleshooting.json',
      baseUrl: 'https://docs.particle.io/'
    }))
    // Create HTML pages with meta http-equiv='refresh' redirects
    .use(redirects({
      config: '../config/redirects.json'
    }))
    .use(canonical({
      hostname: 'https://docs.particle.io',
      pattern: '**/*.md',
      omitExtensions: ['.md'],
      omitTrailingSlashes: false
    }))
    // For files matching pdfGenerationOptions.patterns, clone the file with pdf-generation: true
    // set in its metadata so that the inPlace step below renders a PDF-specific version alongside
    // the normal page (see the comment at the top of pdf-generation.js for why).
    .use(msIf(generate, pdfGeneration.preRender(pdfGenerationOptions)))
    // Replace the {{handlebar}} markers inside Markdown files before they are rendered into HTML and
    // any other files with a .hbs extension in the src folder
    .use(inPlace({
      engine: 'handlebars',
      pattern: ['**/*.md', '**/*.hbs']
    }))
    // Pull the fully-rendered Markdown back out of the clones added above, remove them from the
    // pipeline (they must never be turned into pages of their own), and regenerate any datasheet
    // PDF whose rendered Markdown has changed since the last build. Skips everything if wkhtmltopdf
    // isn't installed on this machine.
    .use(msIf(generate, pdfGeneration.postRender(pdfGenerationOptions)))
    // Remove the .hbs extension from generated files that contained handlebar markers
    .use(copy({
      pattern: '**/*.hbs',
      transform: function removeLastExtension(file) {
        return path.join(path.dirname(file), path.basename(file, path.extname(file)));
      },
      move: true
    }))
    // For select files, stash a copy of the fully processed Markdown (frontmatter stripped,
    // handlebars rendered, auto-generated content inserted) before it's rendered into HTML below.
    // The stashed copy uses a temporary .raw extension so none of the following plugins
    // (markdown, autotoc, layouts, permalinks) mistake it for a page to render; it's restored to
    // a plain .md file near the end of the pipeline so it ends up one level up from the rendered
    // index.html, e.g. reference/cloud-apis/api.md alongside reference/cloud-apis/api/index.html.
    .use(function saveRawMarkdown(files, metalsmith, done) {
      [
        { source: 'reference/device-os/firmware.md', dest: 'reference/device-os/firmware.md.raw' },
        { source: 'reference/cloud-apis/api.md', dest: 'reference/cloud-apis/api.md.raw' }
      ].forEach(function (item) {
        var file = files[item.source];
        if (file) {
          files[item.dest] = {
            contents: Buffer.from(file.contents)
          };
        }
      });
      done();
    })
    // THIS IS IT!
    // Render the main docs files into HTML
    .use(markdown())
    // Add an id to each h2 and h3 header element so they can be linked to
    .use(headerIds({
      selector: 'h2, h3',
      pattern: '**/**/*.md'
    }))
    // For files that have a template frontmatter key, look for that template file in the configured directory and
    // render that template using the Metalsmith file with all its keys as context
    .use(layouts({
      engine: 'handlebars',
      directory: '../templates/layouts'
    }))
    // Rename files so that about.html is converted into about/index.html
    .use(permalinks({
      relative: false
    }))
    .use(copy({
      pattern: '**/google*.txt',
      directory: '../build',
      extension: '.html',
    }))
    // Restore the raw Markdown copies stashed above (see saveRawMarkdown) to plain .md files,
    // now that permalinks has finished creating their sibling index.html files.
    .use(copy({
      pattern: '**/*.md.raw',
      transform: function restoreMarkdownExtension(file) {
        return file.slice(0, -('.raw'.length));
      },
      move: true
    }))
  ;
  return metalsmith;
};

exports.compress = function (callback) {
  Metalsmith(__dirname)
    .clean(false)
    .concurrency(100)
    .source('../build')
    .destination('../build')
    .build(callback);
};

exports.build = function (callback, options) {
  generate = !!(options && options.generate);
  git.branch(function (str) {
    gitBranch = process.env.CIRCLE_BRANCH || str;
    exports.metalsmith()
      .build(function (err, files) {
        if (err) {
          throw err;
        }
        if (callback) {
          callback(err, files);
        }
      });
  });
};

exports.test = function (callback) {
  generate = false;
  var server = serve({ cache: 300, port: 8081 });
  git.branch(function (str) {
    gitBranch = process.env.CIRCLE_BRANCH || str;
    generateSearch = true;
    exports.metalsmith()
      .use(server)
      .build(function (err, files) {
        if (err) {
          console.error(err, err.stack);
        }
        if (callback) {
          callback(err, files);
        }
      });
  });
  return server;
};

exports.server = function (callback, options) {
  environment = 'development';
  generate = !(options && options.generate === false);
  git.branch(function (str) {
    gitBranch = process.env.CIRCLE_BRANCH || str;
    exports.metalsmith().use(serve({ port: 8080 }))
      .use(watch({
        paths: {
          '${source}/content/**/*.md': true,
          '${source}/assets/less/*.less': 'assets/less/*.less',
          '../templates/layouts/reference.hbs': 'content/reference/*.md',
          '../templates/layouts/datasheet.hbs': 'content/datasheets/**/*.md',
          '../templates/layouts/quickstart.hbs': 'content/quickstart/*.md',
          '../templates/layouts/community.hbs': 'content/community/*.md',
          '../templates/layouts/workshops.hbs': 'content/workshops/**/*.md',
          '../templates/layouts/landing.hbs': 'content/*.md',
          '../templates/layouts/main.hbs': 'content/index.md',
          '../templates/helpers/**/*.hbs': 'content/**/*.md',
          '../templates/partials/**/*.hbs': 'content/**/*.md',
          '${source}/assets/js/*.js*': true,
          '${source}/assets/files/**/*': true,
          '${source}/assets/images/**/*': true,
          '../config/device_features.json': 'content/**/*.md',
          '../api-service/src/**/*.js': 'content/reference/cloud-apis/api.md',
          '../config/redirects.json': '**/*'
        },
        livereload: true
      }))
      .build(function (err, files) {
        if (err) {
          console.error(err, err.stack);
        }
        if (callback) {
          callback(err, files);
        }
      });
  });
};
