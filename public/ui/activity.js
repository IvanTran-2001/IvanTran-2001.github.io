(() => {
  const panel = document.getElementById("github-activity");
  const chart = panel.querySelector(".activity-chart");
  const scroller = chart.querySelector(".activity-scroll");
  const tip = chart.querySelector(".activity-tip");
  const key = panel.querySelector(".activity-key");
  const output = key.querySelector("output");
  const buttons = panel.querySelectorAll("[data-period]");
  const totals = panel.querySelectorAll("dd");
  const format = (options) =>
    new Intl.DateTimeFormat("en-AU", { ...options, timeZone: "UTC" });
  const month = format({ month: "short" });
  const day = format({ dateStyle: "medium" });
  let cells, current;
  const hint = () =>
    scroller.scrollWidth > scroller.clientWidth
      ? "Swipe or select a day"
      : "Select a day to see its count";

  function draw(button) {
    const { start, counts, levels, values, range } = JSON.parse(
      button.dataset.period,
    );
    buttons.forEach((item) =>
      item.setAttribute("aria-pressed", String(item === button)),
    );
    totals.forEach((item, i) => (item.textContent = values[i]));
    panel.querySelector("small").textContent = range;
    tip.hidden = true;
    const date = new Date(start);
    const offset = date.getUTCDay();
    const weeks = Math.ceil((counts.length + offset) / 7);
    const grid = document.createElement("div");
    grid.className = "activity-grid";
    grid.style.setProperty("--weeks", weeks);
    let column;
    cells = counts.map((count, i) => {
      const weekday = (i + offset) % 7;
      if (!i || !weekday) {
        column = document.createElement("div");
        column.className = "activity-week";
        grid.append(column);
      }
      if (date.getUTCDate() === 1 && i < counts.length - 12)
        column.dataset.month = month.format(date);
      const cell = document.createElement("button");
      cell.type = "button";
      cell.tabIndex = -1;
      cell.style.gridRow = weekday + 1;
      cell.dataset.level = levels[i];
      cell.setAttribute(
        "aria-label",
        `${day.format(date)} · ${count} contribution${count === 1 ? "" : "s"}`,
      );
      column.append(cell);
      date.setUTCDate(date.getUTCDate() + 1);
      return cell;
    });
    current = cells.at(-1);
    current.tabIndex = 0;
    scroller.replaceChildren(grid);
    scroller.scrollLeft = scroller.scrollWidth;
    output.textContent = values[1]
      ? hint()
      : "No contributions recorded for this year";
    for (const animation of scroller.getAnimations()) {
      animation.currentTime = 0;
      animation.play();
    }
  }

  function inspect(cell) {
    current.tabIndex = -1;
    current.removeAttribute("data-selected");
    current = cell;
    current.tabIndex = 0;
    current.dataset.selected = "";
    tip.textContent = cell.getAttribute("aria-label");
    output.textContent = hint();
    tip.hidden = false;
    const parent = chart.getBoundingClientRect(),
      rect = cell.getBoundingClientRect();
    const x = rect.left - parent.left + (rect.width - tip.offsetWidth) / 2;
    tip.style.left =
      Math.max(0, Math.min(x, chart.clientWidth - tip.offsetWidth)) + "px";
    tip.style.top = rect.top - parent.top - tip.offsetHeight - 8 + "px";
  }
  for (const name of ["pointerover", "focusin", "click"]) {
    scroller.addEventListener(name, (event) => {
      if (
        event.target.matches("button") &&
        (name !== "pointerover" || event.pointerType !== "touch")
      )
        inspect(event.target);
    });
  }
  function hide() {
    if (!tip.hidden) output.textContent = tip.textContent;
    tip.hidden = true;
  }
  for (const name of ["pointerleave", "focusout", "scroll"])
    scroller.addEventListener(name, hide);
  window.addEventListener("resize", hide);
  scroller.addEventListener("keydown", (event) => {
    if (event.key === "Escape") hide();
    const step = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[
      event.key
    ];
    if (!step) return;
    event.preventDefault();
    cells[cells.indexOf(event.target) + step]?.focus();
  });
  buttons.forEach((button) => (button.onclick = () => draw(button)));
  buttons[0].parentElement.hidden = chart.hidden = key.hidden = false;
  draw(buttons[0]);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      scroller.classList.toggle("drawing", entry.isIntersecting);
    }).observe(chart);
  }
})();
