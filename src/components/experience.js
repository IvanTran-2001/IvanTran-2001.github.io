import { destination } from "./destination.js";
import { icon } from "./icons.js";
import { links, meta } from "./layout.js";

function courses(items) {
  return `<details class="courses" id="credentials">
 <summary><span>${icon("award")}AI evaluation courses (${items.length})</span></summary>
 <ul>${items.map(({ title, date, url }) => `<li><a ${destination(url)} aria-label="Verify ${title} on Mercor"><span>${title}</span><small>${date}</small>${icon("external")}</a></li>`).join("")}</ul>
 </details>`;
}
export function experienceRow({
  id,
  name,
  role,
  text,
  count,
  credentials,
  links: items,
}) {
  return `<article class="row sheet pinned" id="${id}"><span class="pushpin" aria-hidden="true"></span><div><h3>${name}</h3><p class="meta">${meta(role)}</p>${count ? `<p class="count meta">${meta(count)}</p>` : ""}</div>
 <div${id === "open-source" ? ' id="devtasks-contrib"' : ""}><p>${text}</p>
 ${items?.length ? links(items) : ""}
 ${credentials ? courses(credentials) : ""}</div></article>`;
}
