import { sectionIndex } from "./navigation.js";
import { icon } from "./icons.js";
import { visual } from "./visuals.js";
import { layout, links, stats, projectLinks, meta } from "./layout.js";

function media(asset) {
  if (!asset) return "";
  const [file, caption] = asset;
  const video = file.endsWith(".mp4");
  const content = video
    ? `<video controls playsinline preload="none" poster="../media/${file.replace(".mp4", "-poster.jpg")}" aria-label="${caption}" src="../media/${file}"></video>`
    : file
        .split(" ")
        .map(
          (src, i) =>
            `<img class="expandable" loading="lazy" alt="${caption}${file.includes(" ") ? " — step " + (i + 1) : ""}" src="../media/${src}">`,
        )
        .join("");
  return `<figure class="sheet photo${video ? "" : " pinned"}">${video ? "" : '<span class="pushpin" aria-hidden="true"></span>'}<div class="screens">${content}</div><figcaption class="hand">${caption}</figcaption></figure>`;
}
export function casePage(item, next) {
  const words = item.sections.reduce(
    (count, [, title, body]) =>
      count + (title + " " + body).split(/\s+/).length,
    0,
  );
  const minutes = Math.max(1, Math.ceil(words / 210));
  return layout({
    project: true,
    title: item.title + " — Ivan Tran",
    description: item.summary,
    content: `
<article class="case">
<a class="back" href="../index.html#${item.anchor || "project-friendchise"}">${icon("left")} Back to work</a>
<div class="tag">${meta(item.category + " · " + minutes + " min read")}</div>
<h1>${item.title}<span>.</span></h1>
<p class="lead">${item.summary}</p>
${projectLinks(item.links)}
${item.metrics ? stats(item.metrics) : ""}
<div class="reading" id="jump">
${sectionIndex(item.sections)}
<div>${item.sections
      .map(
        ([id, title, body, asset]) =>
          `<section id="${id}"><h2>${title}</h2>${body
            .split("\n")
            .map((p) => `<p>${p}</p>`)
            .join(
              "",
            )}${media(asset)}${id === "overview" && (item.illustration || item.visual) ? visual(item.illustration || item.visual) : ""}</section>`,
      )
      .join("")}</div>
</div>
<div class="next">${links([["All work", "../index.html#work", "grid"], next])}</div>
</article>`,
  });
}
