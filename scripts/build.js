import { createHash } from "node:crypto";
import {
  cpSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
  readdirSync,
} from "node:fs";
import { resolve } from "node:path";
import { period } from "../src/components/activity.js";
import { home } from "../src/components/home.js";
import { casePage } from "../src/components/case.js";
import { projects } from "../src/content/projects.js";

const pages = { "index.html": home() };
const sequence = Object.entries(projects);
sequence.forEach(([slug, item], index) => {
  const [nextSlug, nextProject] = sequence[(index + 1) % sequence.length];
  pages["projects/" + slug + ".html"] = casePage(item, [
    "Next · " + nextProject.title,
    nextSlug + ".html",
  ]);
});
// Check exact case even when developing on a case-insensitive macOS volume.
const assets = new Set(readdirSync("public", { recursive: true }));
const ids = new Map();
for (const [path, html] of Object.entries(pages)) {
  if (Array.from(html.matchAll(/<h1[ >]/g)).length !== 1)
    throw Error("Expected one main heading in " + path);
  for (const [image] of html.matchAll(/<img\b[^>]*>/g))
    if (!image.includes(' alt="')) throw Error("Missing image alt in " + path);
  const list = Array.from(html.matchAll(/\sid="([^"]+)"/g), (m) => m[1]);
  if (new Set(list).size !== list.length)
    throw Error("Duplicate ID in " + path);
  ids.set(path, new Set(list));
}
for (const [path, html] of Object.entries(pages)) {
  for (const [, ref] of html.matchAll(/\s(?:href|src|poster)="([^"]*)"/g)) {
    const url = new URL(ref, "https://local/" + path);
    if (url.origin !== "https://local") continue;
    const file = decodeURIComponent(url.pathname.slice(1));
    if (!ids.has(file) && !assets.has(file) && file !== "site.css")
      throw Error(path + ": missing " + ref);
    if (/\.pdf$/i.test(file)) {
      const anchor = html
        .match(/<a [^>]*>/g)
        ?.find((tag) => tag.includes(`href="${ref}"`));
      const count = Number(anchor?.match(/data-pages="(\d+)"/)?.[1]);
      if (!anchor?.includes("data-preview=") || !count)
        throw Error(path + ": missing PDF popup for " + ref);
      const layers = JSON.parse(
        readFileSync("public/" + file.replace(/\.pdf$/i, ".json"), "utf8"),
      );
      if (layers.length !== count)
        throw Error("Check PDF text layers: " + file);
      for (let page = 1; page <= count; page++) {
        const preview = file.replace(
          /\.pdf$/i,
          page === 1 ? ".png" : `-${page}.png`,
        );
        if (!assets.has(preview)) throw Error(path + ": missing " + preview);
      }
    }
    if (url.hash && !ids.get(file)?.has(url.hash.slice(1)))
      throw Error(path + ": invalid fragment " + ref);
  }
}
const output = resolve("dist");
rmSync(output, { force: true, recursive: true });
mkdirSync(output);
writeFileSync(output + "/activity.json", JSON.stringify(period("recent")));
cpSync("public", output, {
  recursive: true,
  filter: (path) => !path.endsWith(".DS_Store"),
});
// Keep the PDF URL used in earlier applications working.
cpSync("public/Ivan-Tran-Resume.pdf", output + "/Ivan Tran - Resume.pdf");
writeFileSync(
  output + "/site.css",
  [
    "base",
    "home",
    "folder",
    "activity",
    "case",
    "visuals",
    "interaction",
    "workshop",
    "sketch",
    "motion",
  ]
    .map((x) => readFileSync("src/styles/" + x + ".css", "utf8"))
    .join("\n"),
);
// Refresh cached styles and scripts only when their contents change.
const versions = new Map();
for (const [path, html] of Object.entries(pages)) {
  const versioned = html.replace(
    /(?:href|src)="(?:\.\.\/)?([\w./-]+\.(?:css|js))"/g,
    (tag, file) => {
      if (!versions.has(file)) {
        const bytes = readFileSync(output + "/" + file);
        versions.set(
          file,
          createHash("sha256").update(bytes).digest("hex").slice(0, 12),
        );
      }
      return tag.slice(0, -1) + "?v=" + versions.get(file) + '"';
    },
  );
  writeFileSync(output + "/" + path, versioned);
}
console.log("Built and checked " + ids.size + " pages.");
