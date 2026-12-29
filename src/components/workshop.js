import { link, meta } from "./layout.js";
import { icon } from "./icons.js";
import { workshop } from "../content/workshop.js";

export function workbench() {
  return `<section id="workshop" class="workshop">
 <div class="pencil">After hours</div>
 <h2>On my workbench<span>.</span></h2>
 <div class="bench">
 <article id="project-touchdesk">
 <div class="tag">${meta("TouchDesk · macOS prototype")}</div>
 <h3>Two screens, one cursor</h3>
 <p>${workshop.touch}</p>
 <figure class="desk-paper">
 <svg viewBox="0 0 460 212" role="img" aria-label="Sketch of a laptop and external touchscreen. A touch on the second display maps to that screen while the mouse stays on the laptop." fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
 <g transform="rotate(-3 123 106)">
 <path d="M34 148 36 51q0-6 8-6l158 1q7 0 7 7l1 96M17 148q90-2 210 1l-7 8q-5 3-18 3H39q-21 0-22-12Z" fill="var(--paper)"/>
 <path d="M44 55h157v83H43Z M104 150h37"/>
 <path d="M55 69h80m-80 8h54m-54 8h75" opacity=".3"/>
 <path d="M133 89l6 28 6-9 11-2Z" fill="var(--blue)" stroke="var(--blue)"/>
 <path d="M144 83q6-35 39-52m-10 0h11l-3 10" stroke="var(--blue)" stroke-width="1.8"/>
 </g>
 <g transform="rotate(3 332 92)">
 <rect x="237" y="36" width="205" height="125" rx="7" fill="var(--paper)"/>
 <path d="M247 45h185v106H247Z M237 100q-15 0-14 19v9q0 7-13 7"/>
 <g stroke="var(--blue)"><circle cx="352" cy="92" r="21" opacity=".35"/><circle cx="352" cy="92" r="12"/><circle cx="352" cy="92" r="4" fill="var(--blue)"/>
 <path d="M348 119q-8 41-42 60m11-2-12 3 4-12" stroke-width="1.8"/></g>
 </g>
 <g fill="var(--blue)" stroke="none" class="hand"><text x="187" y="24">mouse stays here</text><text x="165" y="192">touch lands here</text></g></svg>
 <figcaption>Design goal · independent mouse and touch input</figcaption>
 </figure>
 ${link(["Read my TouchDesk notes", "projects/touchdesk.html"])}
 </article>
 <article id="puzzle" class="challenge" hidden>
 <div class="tag"><span>A puzzle for you</span><span data-level></span></div>
 <h3>Connect the screens</h3>
 <p id="rules">Turn the tiles clockwise to run one cable through all nine squares, from the laptop to the monitor. How few turns can you use?</p>
 <span id="keyboard-tip" hidden>Use the arrow keys to move and Space or Enter to turn a tile.</span>
 <div class="puzzle-body">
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
