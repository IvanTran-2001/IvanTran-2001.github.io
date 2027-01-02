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

  const pencil = chart.querySelector(".activity-pencil");
  let visible = false;
  let strokes = [];
  function stopDrawing() {
    for (const stroke of strokes) stroke.cancel();
    strokes = [];
  }

  // Sweep the visible width only, even when the calendar scrolls horizontally.
  function reveal() {
    stopDrawing();
    if (
      !visible ||
      document.documentElement.dataset.motion !== "on" ||
      !scroller.animate
    )
      return;
    const width = scroller.clientWidth;
    const height = scroller.clientHeight;
    const passes = width > 600 ? 14 : 8;
    const masks = [],
      positions = [];
    for (let i = 0; i <= passes; i++) {
      const x = (width * i) / passes;
      const edge = Math.min(x, width - x, (width / passes) * 0.52);
      const skew = i % 2 ? edge : -edge;
      masks.push({
        clipPath: `polygon(0 0, ${x - skew}px 0, ${x + skew}px 100%, 0 100%)`,
      });
      const left = scroller.offsetLeft + x + (i === 0 ? 0 : edge) - 4;
      const top = (i % 2 ? height - 9 : 32) - 23;
      positions.push({
        transform: `translate(${left}px,${top}px) rotate(${i % 2 ? 6 : -12}deg)`,
        opacity: i === 0 || i === passes ? 0 : 1,
      });
    }
    const timing = { duration: passes * 85, easing: "ease-in-out" };
    strokes = [
      scroller.animate(masks, timing),
      pencil.animate(positions, timing),
    ];
  }
  document.addEventListener("motionchange", stopDrawing);
  for (const name of ["pointerdown", "focusin", "wheel"])
    scroller.addEventListener(name, stopDrawing);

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
    reveal();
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

  // Refresh cached pages without interrupting a selected year or keyboard navigation.
  const recent = buttons[0];
  const interval = 15 * 60 * 1000;
  let nextCheck = 0;
  async function refresh() {
    if (document.hidden || Date.now() < nextCheck) return;
    nextCheck = Date.now() + interval;
    try {
      const response = await fetch("activity.json", { cache: "no-cache" });
      if (!response.ok) return;
      const data = await response.json();
      const previous = JSON.parse(recent.dataset.period);
      if (
        data.start < previous.start ||
        !Array.isArray(data.counts) ||
        ![365, 366].includes(data.counts.length) ||
        data.levels?.length !== data.counts.length ||
        data.values?.length !== totals.length
      )
        return;
      const updated = JSON.stringify(data);
      if (updated === recent.dataset.period) return;
      const selected = recent.getAttribute("aria-pressed") === "true";
      if (selected && (scroller.contains(document.activeElement) || !tip.hidden))
        return;
      recent.dataset.period = updated;
      if (selected) draw(recent);
    } catch {
      // Keep the calendar embedded in the page when offline.
    }
  }
  refresh();
  document.addEventListener("visibilitychange", refresh);
  setInterval(refresh, interval);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          visible = false;
          stopDrawing();
        } else if (!visible && entry.intersectionRatio >= 0.35) {
          visible = true;
          reveal();
        }
      },
      { threshold: [0, 0.35] },
    ).observe(chart);
  }
})();
