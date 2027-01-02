import { icon } from "./icons.js";

// Illustrative records only. The final state remains visible without motion.
function warehouse() {
  return `<div class="example">
  <div class="panel-title">Replenishment · Example</div>
  <div class="sources"><span>Stock</span><span>Demand</span><span>Transfers</span></div>
  <div><span>Required</span><b>12 units</b></div>
  <div><span>Already moved</span><b>8 units</b></div>
  <div class="result"><span>Still to move</span><b>4 units</b></div>
  </div>`;
}
function validator() {
  const stories = ["10:42:11", "10:42:03", "10:41:58"];
  return `<div class="example">
  <div class="panel-title">Hacker News · Example</div>
  ${stories.map((time, n) => `<div><span>Story 0${n + 1}</span><b>${time} ${icon("check")}</b></div>`).join("")}
  <div class="result"><span>Newest first</span><b>Pass</b></div></div>`;
}
const visuals = { stock: warehouse, order: validator };
export function visual(key) {
  if (key === "simulator")
    return `<figure class="desk-paper">
 <svg viewBox="0 0 460 212" role="img" aria-label="Sketch of a laptop and external touchscreen. A finger drags upwards in the iPhone Simulator while the mouse stays on the laptop." fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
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
 <rect x="311" y="49" width="63" height="98" rx="10" fill="var(--sheet)"/>
 <path d="M337 55h11M323 70h27M324 137h36"/>
 <g stroke="var(--blue)">
 <path d="M322 83h40m-40 12h29m-29 12h35" opacity=".55"/>
 <path d="M361 129V86m-6 7 6-8 6 8" stroke-dasharray="4 4"/>
 <g class="finger-trace"><circle cx="361" cy="127" r="12" fill="var(--blue)" fill-opacity=".18"/><circle cx="361" cy="127" r="4" fill="var(--blue)"/></g>
 </g></g>
 <g fill="var(--blue)" stroke="none" class="hand"><text x="187" y="24">mouse stays here</text><text x="220" y="195">drag in Simulator ↑</text></g></svg>
 <figcaption>Setup sketch · MacBook and USB touchscreen</figcaption>
 </figure>`;
  return `<div class="art ${key} sheet graph" aria-hidden="true">${visuals[key]()}</div>`;
}
