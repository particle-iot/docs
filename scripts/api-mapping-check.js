'use strict';

// Checks generated/api-mapping.json against the other files in the generated directory and
// records drift in its "flags" section. Run automatically at the end of the generated-file
// steps in metalsmith.js, or manually:  node scripts/api-mapping-check.js
//
// Identifiers (see "identifiers" in the mapping file):
//   api-service(.json, -libraries.json): "<type> <url> | <title>"
//   postman:                             "<method lowercase> <url without {{url}}> | <name>"
//   javascript.md:                       the "### name" headings

const fs = require('fs');
const path = require('path');

const generatedDir = path.join(__dirname, '..', 'generated');
const mappingPath = path.join(generatedDir, 'api-mapping.json');

function readJson(name) {
  return JSON.parse(fs.readFileSync(path.join(generatedDir, name), 'utf8'));
}

function apiId(type, url, title) {
  return type + ' ' + url + ' | ' + title;
}

function postmanIds(items, ids) {
  for (const item of items) {
    if (item.item) {
      postmanIds(item.item, ids);
    }
    else if (item.request) {
      const url = item.request.url && item.request.url.raw ? item.request.url.raw : '';
      ids.add(item.request.method.toLowerCase() + ' ' + url.replace('{{url}}', '') + ' | ' + item.name);
    }
  }
  return ids;
}

// Guide sections (the "guide" list of mapping rows): each must have a {{cloud-api-docs}} helper call and
// a heading in the source Markdown file, and each helper call in the file must be in the mapping.
function checkGuides(mapping) {
  const root = path.join(__dirname, '..');
  const sources = new Set();
  for (const row of mapping.mappings) {
    for (const g of row.guide || []) {
      sources.add(g.source);
    }
  }

  const helperNotInMapping = [];
  const mappingWithoutHelper = [];
  const anchorMissing = [];
  for (const source of [...sources].sort()) {
    const md = fs.readFileSync(path.join(root, source), 'utf8');
    const calls = [];
    for (const m of md.matchAll(/\{\{cloud-api-docs\s+([^}]*)\}\}/g)) {
      const attr = (name) => {
        const a = m[1].match(new RegExp(name + '="([^"]*)"'));
        return a ? a[1] : null;
      };
      calls.push({ method: (attr('method') || '').toLowerCase(), url: attr('url'), title: attr('title') });
    }
    const matches = (call, a) => call.method === a.type && call.url === a.url && (!call.title || call.title === a.title);

    const rows = mapping.mappings.filter((r) => (r.guide || []).some((g) => g.source === source));
    for (const call of calls) {
      if (!rows.some((r) => matches(call, r.apiService))) {
        helperNotInMapping.push(source + ': ' + call.method + ' ' + call.url + (call.title ? ' | ' + call.title : ''));
      }
    }
    const slugs = new Set();
    for (const m of md.matchAll(/^#{2,4} (.+)$/gm)) {
      slugs.add(m[1].trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'));
    }
    for (const row of rows) {
      const a = row.apiService;
      for (const g of row.guide.filter((x) => x.source === source)) {
        if (!calls.some((c) => matches(c, a))) {
          mappingWithoutHelper.push(source + ': ' + apiId(a.type, a.url, a.title));
        }
        if (!slugs.has(g.anchor)) {
          anchorMissing.push(source + ': #' + g.anchor + ' (' + apiId(a.type, a.url, a.title) + ')');
        }
      }
    }
  }
  return {
    guideHelperNotInMapping: helperNotInMapping.sort(),
    guideMappingWithoutHelper: mappingWithoutHelper.sort(),
    guideAnchorNotInSource: anchorMissing.sort(),
  };
}

function check() {
  const mapping = JSON.parse(fs.readFileSync(mappingPath, 'utf8'));

  // Current contents of the generated files
  const current = {
    apiService: new Set(),
    postman: new Set(),
    javascript: new Set(),
  };
  for (const file of ['api-service.json', 'api-service-libraries.json']) {
    for (const e of readJson(file)) {
      current.apiService.add(apiId(e.type, e.url, e.title));
    }
  }
  postmanIds(readJson('particle_api.postman_collection.json').item, current.postman);
  const md = fs.readFileSync(path.join(generatedDir, 'javascript.md'), 'utf8');
  for (const m of md.matchAll(/^### (.+)$/gm)) {
    current.javascript.add(m[1]);
  }

  // What the mapping knows about
  const known = { apiService: new Set(), postman: new Set(), javascript: new Set() };
  const apiWithoutPostman = [];
  const apiWithoutJavascript = [];
  for (const row of mapping.mappings) {
    const a = row.apiService;
    const id = apiId(a.type, a.url, a.title);
    known.apiService.add(id);
    if (row.postman) {
      known.postman.add(row.postman.method.toLowerCase() + ' ' + row.postman.url.replace('{{url}}', '') + ' | ' + row.postman.name);
    }
    else {
      apiWithoutPostman.push(id);
    }
    if (row.javascript.length === 0) {
      apiWithoutJavascript.push(id);
    }
    for (const j of row.javascript) {
      known.javascript.add(j.method);
    }
  }
  for (const j of mapping.javascriptOnly) {
    known.javascript.add(j.method);
  }
  for (const j of Object.keys(mapping.javascriptIgnored)) {
    known.javascript.add(j);
  }
  for (const p of mapping.postmanOnly) {
    known.postman.add(p.method.toLowerCase() + ' ' + p.url.replace('{{url}}', '') + ' | ' + p.name);
  }

  const diff = (a, b) => [...a].filter((x) => !b.has(x)).sort();

  const flags = {
    // In a generated file but not in the mapping: new entries that need to be mapped by hand
    newApiServiceNotInMapping: diff(current.apiService, known.apiService),
    newPostmanNotInMapping: diff(current.postman, known.postman),
    newJavascriptNotInMapping: diff(current.javascript, known.javascript),
    // In the mapping but no longer in a generated file: removed or renamed upstream
    mappedApiServiceMissingFromFile: diff(known.apiService, current.apiService),
    mappedPostmanMissingFromFile: diff(known.postman, current.postman),
    mappedJavascriptMissingFromFile: diff(known.javascript, current.javascript),
    // Known gaps: entries with no counterpart in another file (informational, from the mapping)
    apiServiceWithoutPostman: apiWithoutPostman.sort(),
    apiServiceWithoutJavascript: apiWithoutJavascript.sort(),
    javascriptWithoutApiService: mapping.javascriptOnly.map((j) => j.method).sort(),
    // Guide sections that embed Cloud API documentation (see checkGuides)
    ...checkGuides(mapping),
  };
  const drift = ['newApiServiceNotInMapping', 'newPostmanNotInMapping', 'newJavascriptNotInMapping',
    'mappedApiServiceMissingFromFile', 'mappedPostmanMissingFromFile', 'mappedJavascriptMissingFromFile',
    'guideHelperNotInMapping', 'guideMappingWithoutHelper', 'guideAnchorNotInSource']
    .reduce((n, k) => n + flags[k].length, 0);
  flags.driftCount = drift;

  const oldFlags = JSON.stringify(mapping.flags);
  mapping.flags = flags;
  if (JSON.stringify(flags) !== oldFlags) {
    fs.writeFileSync(mappingPath, JSON.stringify(mapping, null, 2) + '\n');
  }
  return flags;
}

function report(flags) {
  if (flags.driftCount) {
    console.log('api-mapping.json: ' + flags.driftCount + ' entries need attention (see "flags" in generated/api-mapping.json)');
    for (const k of Object.keys(flags)) {
      if (k.match(/^(new|mapped|guide)/) && flags[k].length) {
        console.log('  ' + k + ':');
        flags[k].forEach((x) => console.log('    ' + x));
      }
    }
  }
}

// metalsmith plugin
module.exports = function () {
  return function (files, metalsmith, done) {
    try {
      report(check());
      // Make the mapping available to the browser (used by js-api-cloud-docs.js on the JavaScript reference)
      files['assets/files/api-mapping.json'] = {
        contents: fs.readFileSync(mappingPath)
      };
    }
    catch (e) {
      console.log('api-mapping check failed', e);
    }
    done();
  };
};

if (require.main === module) {
  const flags = check();
  report(flags);
  console.log('drift entries: ' + flags.driftCount);
  process.exit(flags.driftCount ? 1 : 0);
}
