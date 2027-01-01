import { destination } from "./destination.js";
import { icon } from "./icons.js";
const film = "media/friendchise/walkthrough.mp4";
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
 <div class="gallery-bar">
 <div class="gallery-controls" hidden>
 <button data-step="-1" aria-label="Previous screenshot" aria-keyshortcuts="ArrowLeft" title="Previous screenshot (Left arrow)">${icon("left")}</button>
 <span class="slide-name">${slides[0][0]}</span><span class="slide-count">1 / ${slides.length}</span>
 <button data-step="1" aria-label="Next screenshot" aria-keyshortcuts="ArrowRight" title="Next screenshot (Right arrow)">${icon("right")}</button>
 <button class="autoplay" aria-label="Pause slideshow">${icon("pause")}${icon("play")}<small>Slides</small></button>
 </div>
 <a class="watch-demo" ${destination(film)} aria-label="Watch FriendChise demo, 31 seconds">${icon("play")}Watch demo <span>0:31</span></a>
 </div>
 <dialog id="walkthrough" aria-labelledby="demo-title">
 <div class="demo-heading"><h2 id="demo-title">FriendChise demo</h2>
 <button aria-label="Close demo" autofocus>${icon("close")}</button></div>
 <video controls muted playsinline preload="none" poster="media/friendchise/task-poster.jpg" src="${film}" aria-label="Silent walkthrough of tasks and the weekly timetable"></video>
 <div class="demo-caption"><span>Tasks at 0:00 · Weekly timetable at 0:09</span>
 <a class="link" ${destination("projects/friendchise-lessons-challenges.html#state")}>How I kept the sidebar in sync ${icon("right")}</a></div>
 </dialog></div>`;
}
