import { destination } from "./destination.js";
import { icon } from "./icons.js";
import { recognition } from "../content/mercor.js";
import { appStore, repoStats, friendchiseRepo } from "../content/profile.js";

export function highlights() {
  const [contributors, , reviews] = repoStats;
  const items = [
    ["1", "iOS app published", appStore],
    [
      contributors[0],
      "FriendChise contributors",
      friendchiseRepo + "/graphs/contributors",
      contributors[2],
    ],
    [reviews[0], reviews[1], "projects/friendchise.html#role"],
    [
      recognition.rank.replace("top", "Top"),
      `Mercor · Software Engineering (${recognition.year})`,
      "#mercor",
    ],
  ];
  return `<nav class="highlights" aria-label="Career highlights">
    ${items.map(([value, label, href, metric]) => `<a ${destination(href)}><strong data-counter${metric ? ` data-count="${metric}"` : ""}>${value}</strong><span>${label}</span></a>`).join("")}
  </nav>`;
}

export function tracker() {
  const stops = [
    ["top", "Intro"],
    ["work", "Work"],
    ["experience", "Experience"],
    ["open-source", "Open source"],
    ["github-activity", "GitHub activity"],
    ["workshop", "Workshop"],
    ["about", "About"],
    ["contact", "Contact"],
  ];
  return `<nav class="rail" aria-label="Page sections">${stops.map(([id, label]) => `<a href="#${id}"><span>${label}</span></a>`).join("")}</nav>`;
}

export function preferences() {
  return `<div class="preferences" hidden>
 <button id="motion" title="Motion settings" aria-label="Motion settings" aria-haspopup="dialog" aria-controls="motion-options">${icon("settings")}</button>
 <dialog id="motion-options" aria-labelledby="motion-heading">
 <form method="dialog">
 <h2 id="motion-heading">Motion settings</h2>
 <p id="motion-default"></p>
 ${[
   ["ivan-motion", "Animations"],
   ["ivan-smooth-scroll", "Smooth scrolling"],
 ]
   .map(
     ([id, label]) =>
       `<label>${label}<select id="${id}"><option value="auto">Device default</option><option value="on">On</option><option value="off">Off</option></select></label>`,
   )
   .join("")}
 <button class="button primary">Done</button>
 </form></dialog>
 <button id="theme" aria-label="Use dark mode">${icon("moon")}${icon("sun")}</button>
 </div>`;
}

export function sectionIndex(sections) {
  const entries = sections.map(
    ([id, title], i) =>
      `<a href="#${id}"><span class="index-number" aria-hidden="true">${i + 1}${icon("loop")}</span><span>${title}</span></a>`,
  );
  return `<nav class="section-index sheet" aria-label="On this page">
    <strong class="hand">${icon("pencil")} On this page</strong>
    ${entries.join("")}
  </nav>`;
}
