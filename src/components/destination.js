// Keep site navigation native, including Back, middle-click and modifier keys.
const previews = new Map([
  ["Ivan-Tran-Resume.pdf", "Ivan Tran · Résumé"],
  ["Mercor-2026.pdf", "Mercor · 2026 recognition"],
]);

export function destination(url) {
  const href = 'href="' + url.replaceAll("&", "&amp;") + '"';
  const path = url.split(/[?#]/)[0];
  const external = /^https?:\/\//i.test(url);
  const file = /\.(pdf|mp4|zip|dmg)$/i.test(path);
  if (!external && !file) return href;

  const preview = previews.get(path.split("/").pop());
  const description = path.endsWith(".pdf")
    ? "PDF, opens in a new tab"
    : "Link opens in a new tab";
  return `${href}${preview ? ` data-preview="${preview}"` : ""} target="_blank" rel="noopener noreferrer" title="${description}" aria-description="${description}"`;
}
