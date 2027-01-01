const marks = {
  github:
    "M12 .8a11.3 11.3 0 0 0-3.57 22.02c.56.1.77-.24.77-.54v-2.1c-3.15.68-3.81-1.34-3.81-1.34-.51-1.3-1.25-1.65-1.25-1.65-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.51-.29-5.15-1.26-5.15-5.59 0-1.23.44-2.24 1.17-3.03-.12-.29-.51-1.44.11-2.99 0 0 .95-.3 3.11 1.16a10.75 10.75 0 0 1 5.67 0c2.16-1.46 3.11-1.16 3.11-1.16.62 1.55.23 2.7.11 2.99.73.79 1.17 1.8 1.17 3.03 0 4.34-2.65 5.3-5.17 5.58.41.35.77 1.04.77 2.1v3.09c0 .3.21.65.78.54A11.3 11.3 0 0 0 12 .8Z",
  linkedin:
    "M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2ZM4.5 9.5h3.2V20H4.5ZM6.1 4a1.86 1.86 0 1 0 0 3.72A1.86 1.86 0 0 0 6.1 4Zm4 5.5v10.5h3.2v-5.2c0-1.37.27-2.68 1.97-2.68 1.67 0 1.72 1.56 1.72 2.77V20h3.2v-5.76c0-2.83-.61-4.99-3.91-4.99-1.59 0-2.66.87-3.1 1.7h-.04V9.5Z",
};
const strokes = {
  expand: "M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6",
  trophy:
    "M6 3h12v4c0 5-3 8-6 8s-6-3-6-8zM6 5H2q0 7 6 7m10-7h4q0 7-6 7m-4 3v4m-4 2h8",
  settings:
    "M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M18 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  pencil: "M3 21l1-5L17 3q1-1 2 0l2 2q1 1 0 2L8 20zM4 16l4 4M15 5l4 4",
  loop: "M17 3C9 0 1 6 2 14s13 10 18 3C26 8 17 1 8 5",
  chevron: "m6 9 6 6 6-6",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",
  globe:
    "M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM2 12h20M12 2c-5 5-5 15 0 20 5-5 5-15 0-20Z",
  phone: "M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2Zm4 16h2",
  book: "M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",
  code: "m8 7-5 5 5 5m8-10 5 5-5 5M14 3l-4 18",
  folder:
    "M3 19V6q0-2 2-2h5l2 3h7q2 0 2 2v2M3 19l2-8h17l-2 8q0 1-2 1H5q-2 0-2-1Z",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "M5 5l14 14M5 19 19 5",
  pause: "M8 5v14M16 5v14",
  moon: "M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
  right: "M4 12h15m-6-6 6 6-6 6",
  left: "M20 12H5m6-6-6 6 6 6",
  up: "M12 20V4m-7 7 7-7 7 7",
  down: "M12 4v16m-7-7 7 7 7-7",
  external:
    "M14 4h6v6m0-6L10 14m0-9H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11q2 0 2-2v-4",
  file: "M5 3h9l5 5v13H5zM14 3v6h5M9 13h6m-6 4h5",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  award:
    "M8 14 6 22l6-3 6 3-2-8M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM9 9l2 2 4-4",
  pull: "M5 8v8M8 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM8 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM19 16V9q0-4-4-4h-3m3-3-3 3 3 3",
  check: "M4 12l5 5L20 6",
  play: "M6 3v18l14-9z",
};
export function icon(name) {
  if (marks[name])
    return `<svg class="icon icon-${name}" aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="${marks[name]}"/></svg>`;
  if (!strokes[name]) throw Error("Unknown icon " + name);
  return `<svg class="icon icon-${name}" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${strokes[name]}"/></svg>`;
}
