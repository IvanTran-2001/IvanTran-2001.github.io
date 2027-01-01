(() => {
  if (typeof HTMLDialogElement === "undefined") return;
  const viewer = document.querySelector("#document-viewer");
  const page = viewer.querySelector("img");
  const pane = viewer.querySelector(".document-page");
  const zoom = viewer.querySelector("[data-zoom]");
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
      page.alt = name + ". Open the PDF for accessible text and links.";
      page.src = link.href.replace(/\.pdf$/, ".png");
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
