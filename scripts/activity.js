// Read only the public calendar. Never put a GitHub token in the browser.
import { readFileSync, writeFileSync } from "node:fs";
import { github } from "../src/content/profile.js";

const endpoint = `https://github.com/users/${new URL(github).pathname.slice(1)}/contributions`;
const file = "src/content/activity.json";
const cache = JSON.parse(readFileSync(file, "utf8"));

async function fetchPeriod(year) {
  const query = year ? `?from=${year}-01-01&to=${year}-12-31` : "";
  const response = await fetch(endpoint + query, {
    headers: { "Accept-Language": "en" },
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw Error(`GitHub returned ${response.status}`);
  const html = await response.text();
  const totals = new Map(
    [
      ...html.matchAll(
        /for="(contribution-day-component-[\d-]+)"[^>]*>(No|[\d,]+) contributions? on/g,
      ),
    ].map(([, id, n]) => [id, n === "No" ? 0 : Number(n.replaceAll(",", ""))]),
  );
  const days = [
    ...html.matchAll(
      /data-date="([\d-]+)" id="(contribution-day-component-[\d-]+)" data-level="([0-4])"/g,
    ),
  ]
    .map(([, date, id, level]) => ({ date, count: totals.get(id), level }))
    .sort((a, b) => a.date.localeCompare(b.date));
  const start = Date.parse(days[0]?.date);
  if (
    days.length < 365 ||
    days.length > 371 ||
    (year &&
      (days[0].date !== year + "-01-01" ||
        days.at(-1).date !== year + "-12-31")) ||
    days.some(
      ({ date, count }, i) =>
        !Number.isSafeInteger(count) ||
        Date.parse(date) !== start + i * 86400000,
    )
  )
    throw Error("Incomplete contribution calendar");
  return {
    start: days[0].date,
    counts: days.map((d) => d.count),
    levels: days.map((d) => d.level).join(""),
  };
}

try {
  const recent = await fetchPeriod();
  const end = new Date(
    Date.parse(recent.start) + (recent.counts.length - 1) * 86400000,
  );
  // GitHub pads the first week. Only count dates within the displayed 12 months.
  const first = new Date(end);
  first.setUTCFullYear(first.getUTCFullYear() - 1);
  if (first.getUTCMonth() === end.getUTCMonth())
    first.setUTCDate(first.getUTCDate() + 1);
  const skip = (first - Date.parse(recent.start)) / 86400000;
  if (skip < 0) throw Error("Incomplete rolling year");
  const snapshot = {
    recent: {
      start: first.toISOString().slice(0, 10),
      counts: recent.counts.slice(skip),
      levels: recent.levels.slice(skip),
    },
  };
  for (let year = end.getUTCFullYear() - 1; year >= 2026; year--) {
    snapshot[year] = cache[year] ?? (await fetchPeriod(year));
  }
  writeFileSync(file, JSON.stringify(snapshot) + "\n");
  console.log(
    "Updated GitHub activity through",
    end.toISOString().slice(0, 10),
  );
} catch (error) {
  if (process.env.GITHUB_EVENT_NAME === "schedule") throw error;
  console.warn("Keeping dated GitHub activity snapshot:", error.message);
}
