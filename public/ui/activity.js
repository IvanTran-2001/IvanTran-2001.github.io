(() => {
  const panel = document.getElementById("github-activity");
  const scroller = panel.querySelector(".activity-scroll");
  const key = panel.querySelector(".activity-key");
  const output = key.querySelector("output");
  const { start, days, levels } = scroller.dataset;
  const counts = days.split(",").map(Number);
  const date = new Date(start);
  const format = (options) =>
    new Intl.DateTimeFormat("en-AU", { ...options, timeZone: "UTC" });
  const month = format({ month: "short" });
  const day = format({ dateStyle: "medium" });
  const grid = document.createElement("div");
  grid.className = "activity-grid";
  const weeks = Math.ceil(counts.length / 7);
  grid.style.setProperty("--weeks", weeks);
  let column;
  const cells = counts.map((count, i) => {
    if (i % 7 === 0) {
      column = document.createElement("div");
      column.className = "activity-week";
      if (date.getUTCDate() <= 7 && i < counts.length - 14)
        column.dataset.month = month.format(date);
      grid.append(column);
    }
    const cell = document.createElement("button");
    cell.type = "button";
    cell.tabIndex = -1;
    cell.dataset.level = levels[i];
    cell.setAttribute(
      "aria-label",
      `${day.format(date)} · ${count} contribution${count === 1 ? "" : "s"}`,
    );
    column.append(cell);
    date.setUTCDate(date.getUTCDate() + 1);
    return cell;
  });

  let current = cells.at(-1);
  current.tabIndex = 0;
  function inspect(cell) {
    current.tabIndex = -1;
    current.removeAttribute("data-selected");
    current = cell;
    current.tabIndex = 0;
    current.dataset.selected = "";
    output.textContent = cell.getAttribute("aria-label");
  }
  for (const name of ["pointerover", "focusin", "click"]) {
    grid.addEventListener(name, (event) => {
      if (event.target.matches("button")) inspect(event.target);
    });
  }
  grid.addEventListener("keydown", (event) => {
    const step = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[
      event.key
    ];
    if (!step) return;
    event.preventDefault();
    cells[cells.indexOf(event.target) + step]?.focus();
  });
  scroller.append(grid);
  scroller.hidden = key.hidden = false;
  scroller.scrollLeft = scroller.scrollWidth;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      scroller.classList.toggle("drawing", entry.isIntersecting);
    }).observe(panel);
  }
})();
