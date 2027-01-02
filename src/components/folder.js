import { destination } from "./destination.js";
import { icon } from "./icons.js";

function thumbnail([, item]) {
  return `<img loading="lazy" src="media/${item.thumbnail}" alt="">`;
}

function entry(project) {
  const [slug, item] = project;
  return `<a class="entry" id="${item.folderAnchor || item.anchor}" ${destination(`projects/${slug}.html`)}>
    ${thumbnail(project)}
    <b>${item.title}</b>
    <span>${item.preview || item.summary}</span>
    ${icon("right")}
  </a>`;
}

export function projectFolder(items) {
  return `<details id="more-projects">
<summary class="project-folder">
<svg class="folder-tab" aria-hidden="true" width="244" height="34" viewBox="0 0 244 34">
<path d="M.5 34V11Q.5 .5 11 .5H200Q208 .5 213 8L226 26Q231 32.5 239 32.5H244V34" fill="var(--stock)" stroke="var(--edge)"/>
</svg>
<span class="folder-label">${icon("folder")} More projects <span class="amount">${items.length}</span>${icon("chevron")}</span>
<span class="folder-pocket" aria-hidden="true"><span class="folder-prints">
${items.slice(0, 3).map(thumbnail).join("")}
</span></span>
</summary>
<div class="folder-insert">
  <div class="project-list sheet">${items.map(entry).join("")}</div>
  <button type="button" class="folder-close" hidden aria-label="Close more projects">Close ${icon("chevron")}</button>
</div>
</details>`;
}
