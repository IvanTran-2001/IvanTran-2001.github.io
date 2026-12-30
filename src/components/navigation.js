import { destination } from "./destination.js";
import { icon } from "./icons.js";
import { appStore } from "../content/profile.js";

export function highlights() {
  const items = [
    ["1", "iOS app on the App Store", appStore],
    ["440+", "Automated tests", "projects/friendchise.html#testing"],
    ["2", "Merged DevTasks pull requests", "#open-source"],
    [
      "3 → 1",
      "Warehouse reports combined",
      "projects/echt-warehouse.html#spec",
    ],
  ];
  return `<nav class="highlights" aria-label="Career highlights">${items.map(([value, label, href]) => `<a ${destination(href)} aria-label="${value} ${label}"><strong data-counter>${value}</strong><span>${label}</span></a>`).join("")}</nav>`;
}

export function tracker() {
  const stops = [
    ["top", "Intro"],
    ["work", "Work"],
    ["experience", "Experience"],
    ["open-source", "Open source"],
    ["workshop", "Workshop"],
    ["about", "About"],
    ["contact", "Contact"],
  ];
  return `<nav class="rail" aria-label="Page sections">${stops.map(([id, label]) => `<a href="#${id}"><span>${label}</span></a>`).join("")}</nav>`;
}

export function preferences() {
  return `<div class="preferences" hidden>
 <button id="motion" aria-label="Pause animations">${icon("pause")}${icon("play")}</button>
 <button id="theme" aria-label="Use dark mode">${icon("moon")}${icon("sun")}</button>
 </div>`;
}

export function sectionIndex(sections) {
  const entries = sections.map(([id, title], i) =>
    `<a href="#${id}"><span class="index-number" aria-hidden="true">${i + 1}${icon("loop")}</span><span>${title}</span></a>`
  );
  return `<nav class="section-index sheet" aria-label="On this page">
    <strong class="hand">${icon("pencil")} On this page</strong>
    ${entries.join("")}
  </nav>`;
}
