import { destination } from "./destination.js";
// Inline SVG keeps the actual case study links usable without client-side JS.
const web = "projects/friendchise.html#";
const devices = [
  ["web", "Web · Next.js + TypeScript", web + "product"],
  [
    "phone",
    "iOS · React Native + Expo",
    "projects/friendchise-mobile.html#workflows",
  ],
  ["api", "API · Node.js + tRPC", web + "architecture"],
  ["data", "Data · PostgreSQL + Prisma", web + "tech"],
];

function device(index, drawing) {
  // Keep a fixed hit area under each drawing while the foreground lifts.
  const [x, y, width, height, accent] = [
    [42, 76, 270, 157, "20 58"],
    [390, 70, 85, 185, "370 70"],
    [131, 320, 180, 65, "116 325"],
    [373, 328, 100, 70, "356 334"],
  ][index];
  const [id, label, href] = devices[index];
  return `<a class="device device-${id}" ${destination(href)} aria-label="${label}" data-info="${label}">
 <rect x="${x}" y="${y}" width="${width}" height="${height}" fill="transparent"/>
 <g class="float" style="--phase:-${index * 1.6}s"><g class="lift">${drawing}
 <path class="ink-rays" transform="translate(${accent})" d="M0 0l-8-10M8-5l-1-14M-5 10l-12-3"
  fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" pointer-events="none"/></g></g></a>`;
}

function browser() {
  const events = [
    [0, 1, 2],
    [1, 0, 1],
    [2, 2, 0],
    [3, 0, 2],
    [4, 1, 1],
    [2, 3, 0],
    [4, 3, 2],
    [1, 3, 2],
  ];
  return device(
    0,
    `<g transform="translate(32 80) rotate(-10)">
 <rect x="-5" y="5" width="282" height="181" rx="15" fill="#19285a"/>
 <rect width="282" height="181" rx="13" stroke="#122450" stroke-width="2" fill="#fff"/>
 <path d="M1 28V13Q1 1 13 1H269Q281 1 281 13V28Z" fill="#e6ecff"/>
 <path d="M15 14h26" stroke="#8295c3" stroke-dasharray="1 9" stroke-width="6" stroke-linecap="round"/>
 <rect x="71" y="7" width="143" height="14" rx="7" fill="#fff"/>
 <text x="143" y="18" text-anchor="middle" font-size="11" fill="#4c5d8a">friendchise.app</text>
 <path d="M1 28H50V180H13Q1 180 1 168Z" fill="url(#indigo)"/>
 <path d="M14 45q6-2 11 2 5-4 11-2v15q-6-2-11 2-5-4-11-2zM25 47v15" fill="none" stroke="white" stroke-width="2"/>
 <path d="M16 83h19m-19 16h13m-13 16h18m-18 16h12" stroke="#b4caff" stroke-width="4" stroke-linecap="round"/>
 <text x="65" y="55" font-size="15" font-weight="700" fill="#172454">Weekly roster</text>
 <rect x="220" y="41" width="47" height="17" rx="5" fill="#3452fd"/>
 <path d="M232 50h23" stroke="white" stroke-width="3" stroke-linecap="round"/>
 ${["M", "T", "W", "T", "F"].map((day, x) => `<text x="${83 + 41 * x}" y="79" fill="#627397" font-size="11" text-anchor="middle">${day}</text><rect x="${64 + x * 41}" y="87" width="38" height="80" rx="4" fill="#f0f3fb"/>`).join("")}
 ${events.map(([x, y, c]) => `<rect x="${66 + 41 * x}" y="${89 + 19 * y}" width="34" height="${y === 0 ? 33 : 16}" rx="4" fill="${["#3155fa", "#86ddc9", "#ffb575"][c]}"/>`).join("")}
 </g>`,
  );
}
function phone() {
  return device(
    1,
    `<g transform="translate(392 58) rotate(9)">
 <rect x="6" y="3" width="109" height="201" rx="19" fill="#455d9e"/>
 <rect width="109" height="201" rx="19" fill="#fff" stroke="#111f44" stroke-width="6"/>
 <rect x="36" y="8" width="38" height="7" rx="4" fill="#111f44"/>
 <text x="13" y="42" font-size="16" fill="#152045" font-weight="700">My tasks</text>
 ${["Prep dough", "Check stock", "Clean trays"]
   .map(
     (label, i) => `<g transform="translate(10 ${54 + i * 36})">
 <rect width="89" height="30" rx="7" fill="#edf2ff"/><circle cx="12" cy="15" r="6" stroke="#4163e5" fill="${i === 0 ? "#4163e5" : "white"}"/>
 ${i === 0 ? '<path d="M9 15l2 2 4-5" fill="none" stroke="white" stroke-width="1.6"/>' : ""}
 <text x="24" y="19" font-size="10.5" fill="#192657">${label}</text></g>`,
   )
   .join("")}
 <path d="M16 174h77" stroke="#bac6e0" stroke-width="2"/>
 <path d="M38 189h33" stroke="#192657" stroke-width="4" stroke-linecap="round"/></g>`,
  );
}
function server() {
  return device(
    2,
    `<g transform="translate(130 325)">
 ${[30, 0]
   .map(
     (
       y,
     ) => `<g transform="translate(0 ${y})"><path d="M0 0l82-38 103 32v27L103 59 0 27Z" fill="#16245d" stroke="#11204a" stroke-width="2" stroke-linejoin="round"/>
 <path d="M0 0l82-38 103 32-82 38Z" fill="url(#indigo)"/>
 <path d="M103 32l82-38v27l-82 38Z" fill="#233b9e"/>
 <path d="M119 38l52-24" stroke="#849eff" stroke-width="9" stroke-dasharray="3 5"/>
 <path d="M16 18l21 6.5" stroke="#66f3c8" stroke-width="5" stroke-dasharray="1 8" stroke-linecap="round"/></g>`,
   )
   .join("")}
 <text x="93" y="4" fill="white" font-size="20" font-weight="700" text-anchor="middle" transform="rotate(12 93 5)">API</text>
 </g>`,
  );
}
function database() {
  return device(
    3,
    `<g transform="translate(423 336)">
 ${[38, 19, 0]
   .map(
     (y) => `<g transform="translate(0 ${y})" stroke="#17285e" stroke-width="2">
 <path d="M-51 0v19a51 16 0 0 0 102 0V0Z" fill="url(#metal)"/>
 <ellipse rx="51" ry="16" fill="#eff5ff"/>
 <circle cx="-30" cy="19" r="3" fill="#324feb" stroke="none"/></g>`,
   )
   .join("")}
 <ellipse rx="25" ry="7" fill="#718afe"/></g>`,
  );
}
export function stack() {
  const paths = [
    "M170 204Q160 261 195 268T228 307",
    "M389 200Q308 234 308 249T262 296",
    "M305 352Q343 378 384 349",
  ];
  return `<figure class="system sheet graph taped">
 <svg class="stack" viewBox="0 0 530 435" role="group" aria-label="Explore the FriendChise architecture">
 <defs><linearGradient id="indigo" x2="1" y2="1"><stop stop-color="#699aff"/><stop offset="1" stop-color="#213cef"/></linearGradient>
 <linearGradient id="metal"><stop stop-color="#9cb6fa"/><stop offset=".5" stop-color="#f8fbff"/><stop offset="1" stop-color="#91a3ee"/></linearGradient>
 </defs>
 <g aria-hidden="true" class="hand" transform="rotate(-6 69 303)">
 <text x="9" y="298" fill="currentColor">shared API</text>
 <path d="M23 305q36 33 91 33m-11-8 12 8-13 6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
 </g>
 <g class="circuit">
 <g fill="#5274ef" opacity=".16"><path d="M121 369l89-39 118 33-94 62Z"/><ellipse cx="426" cy="403" rx="61" ry="18"/></g>
 ${paths
   .map(
     (
       d,
       i,
     ) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="6 6" stroke-linecap="round"/>
 <path class="packet" pathLength="100" d="${d}" style="--phase:-${i * 0.73}s" stroke-linecap="round" fill="none" stroke="#426aff" stroke-width="6" stroke-dasharray="5 100"/>`,
   )
   .join("")}
 ${browser()}${phone()}${server()}${database()}
 </g></svg>
 <figcaption>Explore the FriendChise stack ↗</figcaption>
 </figure>`;
}
