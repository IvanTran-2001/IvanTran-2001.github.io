import "./build.js";
import { summarise } from "../src/components/activity.js";
import activity from "../src/content/activity.json" with { type: "json" };
import { meta } from "../src/components/layout.js";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import {
  credentials,
  active,
  total,
  mercor,
  recognition,
} from "../src/content/mercor.js";
import { resume } from "../src/content/profile.js";
import { resumeData } from "../src/content/resume.js";

const read = (path) => readFileSync("dist/" + path, "utf8");
const home = read("index.html");
const pages = [
  home,
  ...readdirSync("dist/projects")
    .filter((x) => x.endsWith(".html"))
    .map((x) => read("projects/" + x)),
];
const html = pages.join("\n");
assert.equal(new Set(credentials.map((c) => c.url)).size, credentials.length);
for (const { url, title } of credentials) {
  assert.match(
    url,
    /^https:\/\/work\.mercor\.com\/learn\/verify\/MRC-\d{4}-[A-Z0-9]+$/,
  );
  assert(home.includes(url) && home.includes(title));
}
assert(active >= 0 && active <= total);
assert(home.includes(mercor.role) && home.includes(meta(mercor.count)));
assert(!html.includes("undefined"));
assert(
  home.includes(`href="${recognition.file}"`) &&
    home.includes("View recognition"),
);
assert.equal(
  readFileSync("dist/" + recognition.file)
    .subarray(0, 5)
    .toString(),
  "%PDF-",
);

for (const file of readdirSync("dist/media", {
  recursive: true,
  withFileTypes: true,
})) {
  if (file.isFile())
    assert(html.includes("/" + file.name + '"'), "Unused media: " + file.name);
}
const pdf = readFileSync("dist/" + decodeURIComponent(resume));
assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
for (const section of resumeData.sections)
  for (const { url } of section.items ?? []) {
    const id = new URL(url).hash.slice(1);
    if (id)
      assert(home.includes('id="' + id + '"'), "Missing resume target " + id);
  }
console.log("Checked course links, public counts, media and résumé targets.");

// Verify the static fallback and controls without requiring a browser on Pages.
for (const page of pages) {
  for (const id of [
    "menu",
    "main-nav",
    "theme",
    "motion",
    "motion-options",
    "ivan-motion",
    "ivan-smooth-scroll",
  ]) {
    assert(page.includes('id="' + id + '"'), "Missing control " + id);
  }
  for (const [, id] of page.matchAll(/aria-controls="([^"]+)"/g))
    assert(page.includes('id="' + id + '"'), "Unlinked control " + id);
}
const slides = [...home.matchAll(/<div class="slide frame-\d+"[^>]*>/g)];
assert(slides.length > 1);
assert.equal(slides.filter(([tag]) => !tag.includes(" hidden")).length, 1);
assert.equal(home.match(/class="device device-/g)?.length, 4);
assert.equal(home.match(/<strong data-counter/g)?.length, 4);
const entries = [...home.matchAll(/<a class="entry"[^>]*>(.*?)<\/a>/gs)];
assert(entries.length > 0);
for (const [, entry] of entries) assert.match(entry, /<span>[^<]+<\/span>/);

for (const [stats] of html.matchAll(/<dl class="stats".*?<\/dl>/gs)) {
  assert.equal(stats.match(/<dt data-counter/g)?.length, 3);
}
assert.equal(home.match(/data-count="contributors"/g)?.length, 2);
assert.deepEqual(summarise([0, 0]), ["0", 0, "0 days"]);
assert.deepEqual(summarise([1, 0, 2, 3, 0, 4]), ["10", 4, "2 days"]);
assert.deepEqual(summarise([0, 1]), ["1", 1, "1 day"]);
const livePeriod = JSON.parse(readFileSync("dist/activity.json", "utf8"));
assert.deepEqual(livePeriod.counts, activity.recent.counts);
assert.deepEqual(livePeriod.values, summarise(activity.recent.counts));
assert(home.includes(JSON.stringify(livePeriod)));
assert(activity.recent && activity["2026"]);
assert(!home.match(/"label":"202[45]"/));

for (const [period, { start, counts, levels }] of Object.entries(activity)) {
  assert.equal(levels.length, counts.length);
  assert.match(levels, /^[0-4]+$/);
  assert(counts.every((n) => Number.isSafeInteger(n) && n >= 0));
  if (period === "recent") assert([365, 366].includes(counts.length));
  else {
    assert(Number(period) >= 2026);
    assert.equal(start, period + "-01-01");
    assert.equal(
      Date.parse(start) + counts.length * 86400000,
      Date.UTC(Number(period) + 1, 0, 1),
    );
  }
}
assert(home.includes('id="github-activity"') && home.includes("Top 7%"));
console.log("Checked navigation, highlights and gallery fallback.");

const resumeLinks = [
  ...html.matchAll(/<a [^>]*href="(?:\.\.\/)?Ivan-Tran-Resume\.pdf"[^>]*>/g),
];
assert.equal(resumeLinks.length, pages.length);
for (const [anchor] of resumeLinks) {
  assert(
    anchor.includes('target="_blank"') &&
      anchor.includes("noopener") &&
      anchor.includes("opens in a new tab"),
    "Resume link should open separately and announce it",
  );
}
assert(home.includes("icon-github") && home.includes("icon-linkedin"));
for (const file of [resume, "Mercor-2026.pdf"]) {
  assert(home.includes('href="' + file + '" data-preview='));
  assert(readFileSync("dist/" + file.replace(".pdf", ".png")).length > 0);
}
assert.match(html, /href="report.pdf" data-preview="[^"]+" data-pages="3"/);
console.log("Verified PDF previews, fallback links and social icons.");

import { runInNewContext } from "node:vm";
const puzzle = runInNewContext(read("ui/puzzle.js"));
assert.equal(home.match(/data-tile=/g)?.length, 9);
for (const config of puzzle.puzzles) {
  const board = puzzle.makeBoard(config);
  assert(!puzzle.trace(board).won);
  board.forEach((tile, i) => (tile.turn += config[1][i]));
  assert(puzzle.trace(board).won);
  for (const tile of board) {
    tile.turn++;
    assert(!puzzle.trace(board).won);
    tile.turn--;
  }
}
console.log("Checked all cable puzzle solutions and broken connections.");

// Check the rendered pages, including cards, SVG anchors and inline links.
const anchors = [...html.matchAll(/<a\s[^>]*?href="([^"]+)"[^>]*>/g)];
for (const [tag, href] of anchors) {
  if (/^(#|mailto:)|^[^:?#]+\.html(?:[?#]|$)/.test(href)) {
    assert(!tag.includes("target="), "Keep navigation in place: " + href);
    continue;
  }
  assert(
    tag.includes('target="_blank"') &&
      tag.includes('rel="noopener noreferrer"') &&
      tag.includes("opens in a new tab"),
    "Missing new-tab handling: " + href,
  );
}
console.log("Checked destinations for " + anchors.length + " links.");

// Exercise the public GitHub widget without depending on network access in CI.
const counts = ["stars", "contributors"].map((count) => ({
  dataset: { count },
  textContent: "fallback",
}));
const cache = new Map();
let requests = 0;
const widget = (ok) =>
  runInNewContext(read("ui/repository.js"), {
    document: {
      querySelector: () => ({
        dataset: { repository: "https://github.com/IvanTran-2001/FriendChise" },
      }),
      querySelectorAll: () => counts,
    },
    localStorage: {
      getItem: (key) => cache.get(key),
      setItem: (key, value) => cache.set(key, value),
    },
    URL,
    AbortSignal,
    fetch: async (url) => {
      requests++;
      const data = url.includes("/contributors?anon=1")
        ? [
            { id: 1, type: "User" },
            { id: 2, type: "Bot" },
            { type: "Anonymous" },
            { id: 1, type: "User" },
          ]
        : { stargazers_count: 22, forks_count: 12 };
      return { ok, json: async () => data };
    },
  });
await widget(false);
assert.deepEqual(
  counts.map((c) => c.textContent),
  ["fallback", "fallback"],
);
await widget(true);
assert.deepEqual(
  counts.map((c) => c.textContent),
  ["22", "3"],
);
const before = requests;
await widget(true);
assert.equal(requests, before);
console.log(
  "Verified GitHub fallback, contributor totals including bots and anonymous authors and caching.",
);

assert(
  home.includes('id="folder-touchdesk"') &&
    home.includes('id="project-touchdesk"'),
);
const desk = read("projects/touchdesk.html");
const releaseBase = "https://github.com/IvanTran-2001/TouchDesk/releases/";
const version = home.match(/TouchDesk\/releases\/tag\/v([\d.]+)"/)?.[1];
assert(version, "Missing TouchDesk release link on the homepage");
for (const format of ["zip", "pkg"]) {
  const asset = `TouchDesk-${version}-macOS-universal.${format}`;
  assert(desk.includes(releaseBase + "download/v" + version + "/" + asset));
}
console.log("Verified TouchDesk release and package versions match.");
