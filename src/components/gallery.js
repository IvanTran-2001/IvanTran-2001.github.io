import { icon } from "./icons.js";
const slides = [
  [
    "Weekly roster",
    ["week", "Weekly calendar with shift assignments"],
    ["tasks", "Task list on iPhone"],
  ],
  [
    "Store dashboard",
    ["store", "Store dashboard with shortcuts to tasks and procedures"],
  ],
  ["Shift tasks", ["list", "Task list with department and status filters"]],
  [
    "Scan to task",
    ["tasks", "Choose the scanner"],
    ["upload", "Select a document"],
    ["draft", "Review the suggested task"],
  ],
];
export function gallery() {
  return `<div class="gallery" role="region" aria-label="FriendChise product tour" aria-roledescription="carousel">
 <div class="showcase" id="slides">
 ${slides
   .map(
     (
       [title, ...images],
       index,
     ) => `<div class="slide frame-${images.length}" role="group" aria-label="${index + 1} of ${slides.length} · ${title}" data-title="${title}" ${index ? "hidden" : ""}>
 ${images.map(([name, alt], i) => `<img class="expandable ${images.length === 3 ? "handset" : i ? "phone" : "week"}" loading="lazy" decoding="async" src="media/friendchise/${name}.png" alt="${alt}">`).join("")}</div>`,
   )
   .join("")}
 </div>
 <div class="gallery-controls" hidden>
 <button data-step="-1" aria-label="Previous screenshot">${icon("left")}</button>
 <span>${slides[0][0]}</span>
 <button data-step="1" aria-label="Next screenshot">${icon("right")}</button>
 <button class="autoplay" aria-label="Pause slideshow">${icon("pause")}${icon("play")}</button>
 </div></div>`;
}
