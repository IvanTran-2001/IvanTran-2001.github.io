import snapshot from "../content/activity.json" with { type: "json" };
import { github } from "../content/profile.js";
import { link } from "./layout.js";
import { icon } from "./icons.js";

const date = new Intl.DateTimeFormat("en-AU", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export function summarise(counts) {
  let total = 0,
    active = 0,
    streak = 0,
    longest = 0;
  for (const count of counts) {
    total += count;
    if (count) active++;
    streak = count ? streak + 1 : 0;
    longest = Math.max(longest, streak);
  }
  return [
    total.toLocaleString("en-AU"),
    active,
    longest + (longest === 1 ? " day" : " days"),
  ];
}

export function period(key) {
  const { start, counts, levels } = snapshot[key];
  const first = Date.parse(start);
  const last = first + (counts.length - 1) * 86400000;
  return {
    label: key === "recent" ? "Last 12 months" : key,
    range: date.format(first) + " – " + date.format(last),
    values: summarise(counts),
    start,
    counts,
    levels,
  };
}

export function activity() {
  const periods = [
    "recent",
    ...Object.keys(snapshot)
      .filter((key) => key !== "recent" && snapshot[key].counts.some(Boolean))
      .sort()
      .reverse(),
  ].map(period);
  const labels = ["Contributions", "Active days", "Longest streak"];
  return `<section id="github-activity" aria-labelledby="activity-title">
    <div class="pencil">Behind the builds</div>
    <div class="activity-heading">
      <h2 id="activity-title">${icon("github")} GitHub activity<span>.</span></h2>
      ${link(["View profile", github, "external"])}
    </div>
    <div class="sheet graph activity-paper">
      <div class="activity-controls">
        <div role="group" aria-label="Contribution period" hidden>
          ${periods.map((item, i) => `<button type="button" aria-pressed="${!i}" data-period='${JSON.stringify(item)}'>${item.label}</button>`).join("")}
        </div>
        <small>${periods[0].range}</small>
      </div>
      <div class="activity-chart" hidden>
        <div class="activity-weekdays" aria-hidden="true"><span>Mon</span><span>Wed</span><span>Fri</span></div>
        <div class="activity-scroll"></div>
        <span class="activity-pencil" aria-hidden="true">${icon("pencil")}</span>
        <div class="activity-tip hand" hidden></div>
      </div>
      <div class="activity-key" hidden>
        <output></output>
        <span aria-hidden="true">Less ${[0, 1, 2, 3, 4].map((i) => `<i data-level="${i}"></i>`).join("")} More</span>
      </div>
      <dl class="activity-totals" aria-live="polite" aria-atomic="true">
        ${labels.map((label, i) => `<div><dt>${label}</dt><dd>${periods[0].values[i]}</dd></div>`).join("")}
      </dl>
    </div>
  </section>`;
}
