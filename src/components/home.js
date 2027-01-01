import { destination } from "./destination.js";
import { workbench } from "./workshop.js";
import { gallery } from "./gallery.js";
import { highlights } from "./navigation.js";
import { icon } from "./icons.js";
import { visual } from "./visuals.js";
import { experienceRow } from "./experience.js";
import { layout, link, links, stats, meta } from "./layout.js";
import { stack } from "./stack.js";
import {
  intro,
  repoStats,
  github,
  linkedin,
  live,
  experience,
} from "../content/profile.js";
import { projects } from "../content/projects.js";

function feature() {
  return `<article id="project-friendchise" class="feature">
${gallery()}
<div class="copy">
<div class="tag">${meta(projects.friendchise.category)}</div>
<h3>FriendChise</h3>
<p>${projects.friendchise.preview} <a ${destination("projects/friendchise.html#duplicates")}>How I handled duplicates</a></p>
<p id="project-friendchise-mobile">${projects["friendchise-mobile"].preview} <a ${destination("projects/friendchise-mobile.html")}>Explore the iOS app</a></p>
<div class="project-links">
${link(["Read case study", "projects/friendchise.html"], "button primary")}
${link(["Live site", live, "globe"])}
</div>
</div>
${stats(repoStats)}
</article>`;
}
function selected([slug, item]) {
  return `<article id="${item.anchor}"><a class="preview" ${destination("projects/" + slug + ".html")} aria-label="Read ${item.title}">${visual(item.visual)}</a>
<div class="tag">${meta(item.category)}</div><h3>${item.title}</h3><p>${item.summary}</p>
${link(["Read case study", "projects/" + slug + ".html"])}</article>`;
}
function additionalProjects() {
  const items = Object.entries(projects).filter(([, item]) => item.thumbnail);
  const entries = items
    .map(
      ([slug, item]) =>
        `<a class="entry" id="${item.anchor}" ${destination("projects/" + slug + ".html")}><img loading="lazy" alt="" src="media/${item.thumbnail}"><b>${item.title}</b><span class="meta">${meta(item.category)}</span>${icon("right")}</a>`,
    )
    .join("");
  return `<details id="more-projects">
<summary class="project-folder">
<svg class="folder-tab" aria-hidden="true" width="244" height="34" viewBox="0 0 244 34">
<path d="M.5 34V11Q.5 .5 11 .5H200Q208 .5 213 8L226 26Q231 32.5 239 32.5H244V34" fill="var(--stock)" stroke="var(--edge)"/>
</svg>
<span class="folder-label">${icon("folder")} More projects <span class="amount">${items.length}</span>${icon("chevron")}</span>
<span class="folder-pocket" aria-hidden="true"><span class="folder-prints">
${items.slice(0, 3).map(([, item]) => `<img loading="lazy" src="media/${item.thumbnail}" alt="">`).join("")}
</span></span>
</summary>
<div class="folder-insert"><div class="project-list sheet">${entries}</div></div>
</details>`;
}
export function home() {
  return layout({
    title: intro.title,
    description: intro.description,
    content: `
<section class="hero"><div>
<div class="place"><i></i>${meta(intro.location)}</div>
<h1>Full-stack<br><span class="sketch-title">engineer<svg aria-hidden="true" viewBox="0 0 390 20"><path d="M5 16Q159 -2 385 8M164 15Q244 8 335 12" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></span><span>.</span></h1>
<p>${intro.bio}</p><div class="tech">${meta(intro.stack)}</div>
<div class="actions">${link(["View work", "#work"], "button primary")}${link(["GitHub", github])}${link(["LinkedIn", linkedin])}</div>
</div>${stack()}</section>
${highlights()}
<section id="work"><h2>Selected work<span>.</span></h2>
${feature()}
<div class="pair">
${Object.entries(projects)
  .filter(([, item]) => item.visual)
  .map(selected)
  .join("")}
</div>
<div id="more-work">${additionalProjects()}</div></section>
<section id="experience"><h2>Experience &amp; open source<span>.</span></h2>
${experience.map(experienceRow).join("")}</section>
${workbench()}
<section id="about" class="row"><h2>About me<span>.</span></h2><div>
${intro.about.map((text) => `<p>${text}</p>`).join("")}
<p id="skills">${intro.skills}</p>
${links([["LeetCode", "https://leetcode.com/u/C0XKIES/"]])}</div></section>`,
  });
}
