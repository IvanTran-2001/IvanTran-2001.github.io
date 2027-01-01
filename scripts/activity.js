// Read only the public calendar. Never put a GitHub token in the browser.
import { readFileSync, writeFileSync } from "node:fs";
import { github } from "../src/content/profile.js";

try {
  const html = process.argv[2]
    ? readFileSync(process.argv[2], "utf8")
    : await fetch(
        `https://github.com/users/${new URL(github).pathname.slice(1)}/contributions`,
        {
          headers: { "Accept-Language": "en" },
          signal: AbortSignal.timeout(15000),
        },
      ).then((response) => response.text());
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
    new Date(start).getUTCDay() !== 0 ||
    days.some(
      ({ date, count }, i) =>
        !Number.isSafeInteger(count) ||
        Date.parse(date) !== start + i * 86400000,
    )
  )
    throw Error("Incomplete contribution calendar");
  const data = {
    start: days[0].date,
    counts: days.map((d) => d.count),
    levels: days.map((d) => d.level).join(""),
  };
  writeFileSync("src/content/activity.json", JSON.stringify(data) + "\n");
  console.log(
    "GitHub activity through",
    days.at(-1).date,
    data.counts.reduce((a, b) => a + b, 0),
  );
} catch (error) {
  console.warn("Keeping dated GitHub activity snapshot:", error.message);
}
