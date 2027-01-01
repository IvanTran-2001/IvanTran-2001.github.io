// Keep site navigation native, including Back, middle-click and modifier keys.
const previews = new Map([
  ["Ivan-Tran-Resume.pdf", ["Ivan Tran · Résumé", 1]],
  ["Mercor-2026.pdf", ["Mercor · 2026 recognition", 1]],
  ["report.pdf", ["ECHT · Technical report", 3]],
]);

export function destination(url) {
  const href = 'href="' + url.replaceAll("&", "&amp;") + '"';
  const path = url.split(/[?#]/)[0];
  const external = /^https?:\/\//i.test(url);
  const file = /\.(pdf|mp4|zip|dmg)$/i.test(path);
  if (!external && !file) return href;

  const [preview, pages] =
    !external && /\.pdf$/i.test(path)
      ? (previews.get(path.split("/").pop()) ?? ["Document preview", 1])
      : [];
  const description = path.endsWith(".pdf")
    ? "PDF, opens in a new tab"
    : "Link opens in a new tab";
  return `${href}${preview ? ` data-preview="${preview}" data-pages="${pages}"` : ""} target="_blank" rel="noopener noreferrer" title="${description}" aria-description="${description}"`;
}
