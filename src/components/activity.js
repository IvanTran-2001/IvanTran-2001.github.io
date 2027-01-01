import snapshot from "../content/activity.json" with { type: "json" };
import { github } from "../content/profile.js";
import { link } from "./layout.js";

export function activity() {
  const { start, counts, levels } = snapshot;
  const date = new Intl.DateTimeFormat("en-AU", {
    dateStyle: "medium",
    timeZone: "UTC",
  });
  const last = Date.parse(start) + (counts.length - 1) * 86400000;
  const total = counts.reduce((sum, n) => sum + n, 0).toLocaleString("en-AU");
  return `<section id="github-activity" class="sheet graph" aria-label="GitHub activity">
    <div class="activity-heading">
      <div><h3>${total} contributions</h3>
      <small>${date.format(Date.parse(start))} – ${date.format(last)}</small></div>
      ${link(["GitHub profile", github])}
    </div>
    <div class="activity-scroll" data-start="${start}" data-days="${counts.join(",")}" data-levels="${levels}" hidden></div>
    <div class="activity-key" hidden>
      <output>Choose a day to see its count</output>
      <span aria-hidden="true">Less ${[0, 1, 2, 3, 4].map((i) => `<i data-level="${i}"></i>`).join("")} More</span>
    </div>
  </section>`;
}
