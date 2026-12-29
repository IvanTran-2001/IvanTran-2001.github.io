import { destination } from "./destination.js";
import { icon } from "./icons.js";
import { pilot } from "../content/profile.js";

export function highlights() {
  const items = [
    ["6", "Staff using FriendChise daily", "#project-friendchise"],
    ["440+", "Automated tests", "projects/friendchise.html#testing"],
    ["100+", "Pull requests reviewed", "projects/friendchise.html#role"],
    [
      pilot[0][0],
      "Paper processes replaced",
      "projects/friendchise.html#impact",
    ],
  ];
  return `<nav class="highlights" aria-label="Career highlights">${items.map(([value, label, href]) => `<a ${destination(href)} aria-label="${value} ${label}"><strong data-counter>${value}</strong><span>${label}</span></a>`).join("")}</nav>`;
}

export function tracker() {
  const stops = [
    ["top", "Intro"],
    ["work", "Work"],
    ["workshop", "Workshop"],
    ["experience", "Experience"],
    ["open-source", "Open source"],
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
