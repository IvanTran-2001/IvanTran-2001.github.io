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
  return `<div class="art ${key} sheet graph" aria-hidden="true">${visuals[key]()}</div>`;
}
