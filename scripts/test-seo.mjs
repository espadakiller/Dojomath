import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";
import ts from "typescript";

const require = createRequire(import.meta.url);
const cache = new Map();
function load(filename) {
  filename = path.resolve(filename);
  if (cache.has(filename)) return cache.get(filename);
  const exports = {};
  cache.set(filename, exports);
  vm.runInNewContext(ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText, {
    exports, URL, process: { env: {} },
    require(name) {
      if (name.endsWith(".json")) return { default: createRequire(filename)(name) };
      return name.startsWith("@/") ? load(`${name.slice(2)}.ts`) : require(name);
    },
  }, { filename });
  return exports;
}

const { pageMetadata } = load("lib/metadata.ts");
const { publicPages, siteConfig } = load("lib/site.ts");
const { guides, revisionSeason } = load("lib/revisions.ts");
const { chapters } = load("lib/chapters.ts");
for (const [grade, units] of Object.entries(chapters)) {
  const urls = new Set();
  for (const chapter of units) {
    for (const file of chapter.documents) {
      assert.ok(file.href.startsWith(`/fiches/${grade}/${String(chapter.number).padStart(2, "0")}-`));
      assert.ok(!urls.has(file.href), file.href);
      assert.ok(["Cours", "Fiche", "Activité", "Exercices", "Quiz", "Corrigé"].includes(file.kind));
      assert.ok(fs.existsSync(`public${file.href}`) && file.pages > 0, file.href);
      urls.add(file.href);
    }
  }
}
assert.equal(revisionSeason(new Date("2027-01-03T22:59Z")), "Avant la reprise du 4 janvier");
assert.equal(revisionSeason(new Date("2027-01-03T23:00Z")), "Reprendre le rythme en janvier");
assert.equal(revisionSeason(new Date("2027-03-01T10:00Z")), "Révisions au collège");
for (const guide of guides) {
  const href = `/ressources/${guide.slug}`;
  assert.ok(publicPages.includes(href));
  assert.ok(fs.existsSync(`app${href}/page.tsx`));
  assert.ok(fs.existsSync(`public/partage/${guide.slug}.png`));
  for (const id of guide.documents) {
    const file = `/fiches/${guide.grade}/${id}.pdf`;
    assert.ok(chapters[guide.grade].some(ch => ch.documents.some(doc => doc.href === file)));
    assert.ok(fs.existsSync(`public${file}`));
  }
}
for (const page of publicPages) {
  const data = pageMetadata("Titre de la page", "Description propre à cette page", page);
  const url = new URL(page || "/", siteConfig.url).toString();
  assert.equal(data.alternates.canonical, url);
  assert.equal(data.openGraph.url, url);
  assert.equal(data.title.absolute, "Titre de la page | DojoMath");
  assert.equal(data.twitter.title, data.openGraph.title);
  assert.equal(data.twitter.description, data.description);
  assert.equal(data.openGraph.images[0].width, 1200);
}
const sitemap = load("app/sitemap.ts").default();
assert.equal(new Set(sitemap.map(item => item.url)).size, publicPages.length);
assert.ok(sitemap.some(item => item.url.endsWith("/ressources/calcul-fractions")));
for (const url of ["/tarifs", "/cours/4e", "/cours/6e"]) {
  assert.ok(sitemap.some(item => item.url === siteConfig.url + url));
}
assert.ok(!sitemap.some(item => /\?|\/annales\/|\/cours\/(?!4e$|6e$)/.test(item.url)));
assert.ok(!sitemap.some(item => /\/(admin|api|paiement)(\/|$)/.test(item.url)));
assert.ok(sitemap.every(item => item.lastModified === undefined));
const robots = load("app/robots.ts").default();
assert.ok(!robots.rules.disallow.includes("/admin"));
assert.equal(robots.sitemap, `${siteConfig.url}/sitemap.xml`);
console.log("SEO checks passed: branded metadata, canonical/social URL parity, unique public sitemap, resources discovery and no blocked noindex page.");
