import { projectLinks, meta } from "./layout.js";
import { icon } from "./icons.js";
import { visual } from "./visuals.js";
import { workshop, touchdesk } from "../content/workshop.js";

export function touchFeature() {
  return `<article id="${touchdesk.anchor}" class="feature">
    ${visual(touchdesk.illustration)}
    <div class="copy">
      <div class="tag">${meta(touchdesk.category)}</div>
      <h3>TouchDesk</h3>
      <p>${touchdesk.summary}</p>
      ${projectLinks(workshop.links)}
    </div>
  </article>`;
}

export function workbench() {
  return `<section id="workshop" class="workshop">
 <div class="pencil">After hours</div>
 <h2>On my workbench<span>.</span></h2>
 <article id="puzzle" class="challenge" hidden>
 <div><div class="tag"><span>A puzzle for you</span><span data-level></span></div>
 <h3>Connect the screens</h3>
 <p id="rules">Turn the tiles clockwise to run one cable through all nine squares, from the laptop to the monitor. How few turns can you use?</p>
 <span id="keyboard-tip" hidden>Use the arrow keys to move and Space or Enter to turn a tile.</span></div>
 <div><div class="puzzle-body">
 <div class="board" role="group" aria-label="Cable puzzle" aria-describedby="rules keyboard-tip">
 <svg aria-hidden="true" class="port start" viewBox="0 0 40 32"><path d="M5 24V6h25v18M1 24h33l-4 4H5ZM30 16h10"/></svg>
 ${Array.from({ length: 9 }, (_, i) => `<button type="button" data-tile="${i}"><svg viewBox="0 0 64 64" aria-hidden="true"><path/></svg></button>`).join("")}
 <svg aria-hidden="true" class="port end" viewBox="0 0 40 32"><path d="M0 16h6M6 5h31v19H6ZM21 24v5m-6 0h12"/></svg>
 </div>
 </div>
 <div class="puzzle-row">
 <span role="status" class="puzzle-state"></span>
 <button data-reset>Reset</button><button data-next>Next ${icon("right")}</button>
 </div>
 </article></div></section>`;
}
