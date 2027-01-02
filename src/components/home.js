import { icon } from "./icons.js";
import { destination } from "./destination.js";
import { touchFeature, workbench } from "./workshop.js";
import { gallery } from "./gallery.js";
import { highlights } from "./navigation.js";
import { projectFolder } from "./folder.js";
import { visual } from "./visuals.js";
import { activity } from "./activity.js";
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
function currentNote({ title, updated, name, repo, story, progress }) {
  const month = new Intl.DateTimeFormat("en-AU", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(updated));
  return `<aside class="sticky-note current-note" aria-label="${title}">
    <div><h2 class="hand">${icon("pencil")}${title}</h2>
      ${link([name, repo, "github"])}
      <time datetime="${updated}">${month}</time>
    </div>
    <p>${story} ${progress}</p>
    <svg aria-hidden="true" viewBox="0 0 112 70" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <g transform="rotate(-9 20 35)">
        <rect x="5" y="10" width="29" height="50" rx="5"/>
        <path d="M16 55h7M15 15h8"/>
      </g>
      <path d="M19 35c20-24 57-9 48 8S43 37 61 38s11 25 34 13" stroke-dasharray="3 6"/>
      <path d="M93 46C88 38 79 29 79 21a14 14 0 0 1 28 0c0 8-9 20-14 25Z"/>
      <circle cx="93" cy="21" r="5"/>
    </svg>
  </aside>`;
}

function rankingNote({ title, rank, label, story, image }) {
  return `<aside class="sticky-note" aria-label="${title}">
    <h3 class="hand">${icon("trophy")}${title}</h3>
    <b>${rank}</b>
    <small>${label}</small>
    <p>${story}</p>
    <span class="rank-print">
      <img class="expandable" src="${image}" loading="lazy" decoding="async"
        alt="${title} profile showing ${rank} as my legacy all-time best"
        data-lightbox-caption="${title} · ${label} · ${rank}">
    </span>
  </aside>`;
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
${currentNote(intro.currentProject)}
<section id="work"><h2>Selected work<span>.</span></h2>
${feature()}
${touchFeature()}
<div class="pair">
${Object.entries(projects)
  .filter(([, item]) => item.visual)
  .map(selected)
  .join("")}
</div>
<div id="more-work">${projectFolder(Object.entries(projects).filter(([, item]) => item.thumbnail))}</div></section>
<section id="experience"><h2>Experience<span>.</span></h2>
${experience.map(experienceRow).join("")}
</section>
${activity()}
${workbench()}
<section id="about" class="row"><h2>About me<span>.</span></h2><div>
${intro.about.map((text) => `<p>${text}</p>`).join("")}
<p id="skills">${intro.skills}</p>
${links([["LeetCode", "https://leetcode.com/u/C0XKIES/"]])}</div>
${rankingNote(intro.personalNote)}</section>`,
  });
}
