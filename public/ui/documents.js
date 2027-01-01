(() => {
  if (typeof HTMLDialogElement === "undefined") return;
  const viewer = document.querySelector("#document-viewer");
  const pane = viewer.querySelector(".document-page");
  const zoom = viewer.querySelector("[data-zoom]");
  const copy = viewer.querySelector("[data-copy]");
  const measure = document.createElement("canvas").getContext("2d");
  let resetLabel;

  // Match the PDF's line boxes at any zoom level without rerunning layout.
  function textLayer({ width, height, lines }) {
    const layer = document.createElement("div");
    layer.className = "pdf-text";
    for (const line of lines) {
      const span = document.createElement("span");
      span.textContent = line.text;
      span.style.left = `${(100 * line.x) / width}%`;
      span.style.top = `${(100 * line.y) / height}%`;
      span.style.fontSize = `${(100 * line.height) / width}cqw`;
      measure.font = `${line.height}px Arial`;
      const length = measure.measureText(line.text).width;
      if (length) span.style.transform = `scaleX(${line.width / length})`;
      layer.append(span);
    }
    return layer;
  }

  async function enableSelection(href, pages) {
    clearTimeout(resetLabel);
    copy.hidden = true;
    copy.textContent = "Copy text";
    try {
      const url = new URL(href);
      url.pathname = url.pathname.replace(/\.pdf$/i, ".json");
      const response = await fetch(url);
      if (!response.ok) return;
      const layers = await response.json();
      if (!pages[0].isConnected || layers.length !== pages.length) return;
      const text = layers
        .map((page) => page.lines.map((line) => line.text).join("\n"))
        .join("\n\n");
      if (!text.trim()) return;
      layers.forEach((layer, i) => pages[i].append(textLayer(layer)));
      if (!navigator.clipboard?.writeText) return;
      copy.hidden = false;
      copy.onclick = async () => {
        try {
          await navigator.clipboard.writeText(text);
          copy.textContent = "Copied";
        } catch {
          copy.textContent = "Select text to copy";
        }
        clearTimeout(resetLabel);
        resetLabel = setTimeout(() => (copy.textContent = "Copy text"), 2200);
      };
    } catch {
      // The page images and original PDF remain available offline.
    }
  }

  function setZoom(on) {
    pane.classList.toggle("zoomed", on);
    zoom.textContent = on ? "Fit width" : "Zoom in";
  }
  for (const link of document.querySelectorAll("a[data-preview]")) {
    link.title = "Preview PDF";
    link.setAttribute("aria-description", link.title);
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (
        event.defaultPrevented ||
        event.button ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey
      )
        return;
      event.preventDefault();
      const name = link.dataset.preview;
      viewer.querySelector("h2").textContent = name;
      viewer.querySelectorAll("a").forEach((a) => (a.href = link.href));
      const count = Number(link.dataset.pages);
      const pages = Array.from({ length: count }, (_, index) => {
        const page = new Image();
        const url = new URL(link.href);
        url.pathname = url.pathname.replace(
          /\.pdf$/i,
          index ? `-${index + 1}.png` : ".png",
        );
        page.alt = `${name}, page ${index + 1} of ${count}. Open the PDF for accessible text and links.`;
        page.src = url.href;
        page.draggable = false;
        const sheet = document.createElement("div");
        sheet.className = "pdf-sheet";
        sheet.append(page);
        return sheet;
      });
      pane.replaceChildren(...pages);
      enableSelection(link.href, pages);
      setZoom(false);
      viewer.showModal();
      pane.scrollTo(0, 0);
    });
  }
  zoom.onclick = () => setZoom(!pane.classList.contains("zoomed"));
  viewer.querySelector("[data-close]").onclick = () => viewer.close();
  viewer.onclick = (event) => {
    if (event.target === viewer) viewer.close();
  };
})();
