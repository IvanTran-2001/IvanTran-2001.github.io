// Native links work without JavaScript and preserve browser modifier keys.
export function destination(url) {
  const href = 'href="' + url.replaceAll("&", "&amp;") + '"';
  if (url.startsWith("#") || url.startsWith("mailto:")) return href;
  const preview = url.endsWith("Ivan-Tran-Resume.pdf") ? "Ivan Tran · Résumé"
    : url.endsWith("Mercor-2026.pdf") ? "Mercor · 2026 recognition" : "";
  const description = url.endsWith(".pdf")
    ? "PDF, opens in a new tab"
    : "Link opens in a new tab";
  return `${href}${preview ? ` data-preview="${preview}"` : ""} target="_blank" rel="noopener noreferrer" title="${description}" aria-description="${description}"`;
}
