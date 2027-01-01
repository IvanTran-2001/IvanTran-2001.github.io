import { destination } from "./destination.js";
import { preferences, tracker } from "./navigation.js";
import { icon } from "./icons.js";
import {
  resume,
  github,
  linkedin,
  email,
  friendchiseRepo,
} from "../content/profile.js";

// A real separator stays centred even when labels wrap or fonts change.
export function meta(text) {
  return text
    .split(" · ")
    .map((label) => `<span>${label}</span>`)
    .join(" ");
}

function linkSymbol(url) {
  if (url.startsWith("mailto:")) return "mail";
  if (url.endsWith(".pdf")) return "file";
  if (url.includes("/pull/")) return "pull";
  if (url.startsWith(github)) return "github";
  if (url === linkedin) return "linkedin";
  if (url.includes("loom.com")) return "play";
  if (url.includes("apps.apple.com") || url.endsWith("friendchise-mobile.html"))
    return "phone";
  if (url.includes("leetcode.com")) return "code";
  if (url.endsWith("/doc")) return "book";
  if (url.startsWith("https:")) return "external";
  return url.startsWith("#") ? "down" : "right";
}
export function link([label, url, symbol = linkSymbol(url)], style = "") {
  const trailing = ["down", "right", "external"].includes(symbol);
  return `<a ${destination(url)} class="link ${style}">${trailing ? label + icon(symbol) : icon(symbol) + label}</a>`;
}
export const links = (items) =>
  `<div class="links">${items.map((item) => link(item)).join("")}</div>`;
export function projectLinks(items) {
  const [first, second, ...rest] = items;
  const extra =
    rest.length > 1
      ? `<button class="reveal-control" hidden aria-expanded="false" aria-controls="extra-links">More links <span class="amount">${rest.length}</span>${icon("chevron")}</button>
       <div id="extra-links">${links(rest)}</div>`
      : rest.length
        ? link(rest[0])
        : "";
  return `<div class="project-links">${link(first, "button primary")}${second ? link(second) : ""}${extra}</div>`;
}
export const stats = (items) =>
  `<dl class="stats" data-repository="${friendchiseRepo}">${items.map(([n, label, metric]) => `<div><dt data-counter${metric ? ` data-count="${metric}"` : ""}>${n}</dt><dd>${label}</dd></div>`).join("")}</dl>`;

export function layout({ title, description, content, project = false }) {
  const base = project ? "../" : "",
    home = project ? "../index.html" : "";
  return `<!doctype html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta property="og:image" content="https://ivantran-2001.github.io/portfolio.png">
<meta property="og:image:alt" content="Ivan Tran, full-stack software engineer. A sketch of FriendChise on web and iPhone connected to its API and database.">
<link rel="icon" href="${base}favicon.svg">
<link rel="apple-touch-icon" href="${base}apple-touch-icon.png">
<script>try{if(localStorage.getItem("ivan-theme")==="dark")document.documentElement.dataset.theme="dark"}catch{}</script>
<link rel="stylesheet" href="${base}site.css">
<script defer src="${base}ui/navigation.js"></script>
<script defer src="${base}ui/motion.js"></script>
${content.includes("data-repository=") ? `<script defer src="${base}ui/repository.js"></script>` : ""}
${
  project
    ? ""
    : `<script defer src="${base}ui/gallery.js"></script>
<script defer src="${base}ui/activity.js"></script>
<script defer src="${base}ui/puzzle.js"></script>`
}
<link rel="stylesheet" href="${base}lightbox.css">
<script src="${base}lightbox.js" defer></script>
<script src="${base}ui/documents.js" defer></script>
</head>
<body id="top">
<a class="skip" href="#main">Skip to content</a>
<header><div class="progress" aria-hidden="true"></div><div class="wrap bar">
<a class="brand" ${destination(home || "#top")}><img src="${base}favicon.svg" alt="" width="34" height="34">Ivan Tran</a>
<nav aria-label="Main" id="main-nav">${["Work", "Experience", "About", "Contact"].map((x) => `<a ${destination((x === "Contact" ? "" : home) + "#" + x.toLowerCase())}>${x}</a>`).join("")}</nav>
<div class="tools">${preferences()}${link(["Resume", base + resume], "button small")}<button hidden aria-label="Menu" aria-expanded="false" aria-controls="main-nav" id="menu">${icon("menu")}${icon("close")}</button></div>
</div></header>
${project ? "" : tracker()}
<main id="main" class="wrap">${content}</main>
<footer id="contact"><div class="wrap">
<div class="foot sheet postcard"><div><h2>Get in touch<span>.</span></h2>
<p>I’m looking for a full-stack engineering role in Melbourne or a remote role in Australia.</p>
<p class="availability">Australian citizen · Available to start immediately</p></div>
<div class="contact-options">
${link([email, "mailto:" + email], "email")}
${links([
  ["GitHub", github],
  ["LinkedIn", linkedin],
])}
<details><summary>Send a message</summary>
<form action="https://formspree.io/f/mgaveajk" method="post" id="contact-form">
<label>Name<input id="cf-name" required autocomplete="name" name="name"></label>
<label>Email<input id="cf-email" required autocomplete="email" name="email" type="email"></label>
<label>Subject (optional)<input id="cf-subject" name="subject"></label>
<label>Message<textarea id="cf-message" rows="4" name="message" required></textarea></label>
<button class="button">Send message ${icon("mail")}</button></form></details>
</div></div>
<div class="bottom">© Ivan Tran · Melbourne, Australia <a class="link" href="#top">Back to top ${icon("up")}</a></div>
</div></footer>
<dialog id="document-viewer" aria-labelledby="document-title">
<div class="document-tools">
<h2 id="document-title"></h2>
<button type="button" data-copy hidden aria-live="polite">Copy text</button>
<button type="button" data-zoom>Zoom in</button>
<a class="link" target="_blank" rel="noopener noreferrer">Open PDF ${icon("external")}</a>
<a class="link" download>Download</a>
<button type="button" data-close aria-label="Close preview" autofocus>×</button>
</div>
<div class="document-page" tabindex="0"></div>
</dialog></body></html>`;
}
