(() => {
  const root = document.documentElement;
  const button = document.getElementById("motion");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const system = document.querySelector(".system");
  const animations = new Set();
  const options = document.getElementById("motion-options");
  const motion = document.getElementById("ivan-motion");
  const scroll = document.getElementById("ivan-smooth-scroll");
  const enabled = (field) =>
    field.value === "auto" ? !reduced.matches : field.value === "on";
  const allowed = () => enabled(motion);
  function apply() {
    root.dataset.motion = allowed() ? "on" : "off";
    root.dataset.scroll = enabled(scroll) ? "smooth" : "instant";
    document.getElementById("motion-default").textContent =
      "Device default is " +
      (reduced.matches ? "off" : "on") +
      ". Changes apply only to this site.";
    if (!allowed()) {
      for (const animation of animations) animation.cancel();
      if (system) system.querySelector(".circuit").style.transform = "";
    }
    document.dispatchEvent(new Event("motionchange"));
  }
  button.onclick = () => options.showModal();
  const preferences = [motion, scroll];
  function restorePreferences() {
    for (const field of preferences) {
      try {
        const saved = localStorage.getItem(field.id);
        field.value = saved === "on" || saved === "off" ? saved : "auto";
      } catch {
        // Keep the current choice when storage is unavailable.
      }
    }
    apply();
  }
  for (const field of preferences) {
    field.onchange = () => {
      try {
        if (field.value === "auto") localStorage.removeItem(field.id);
        else localStorage.setItem(field.id, field.value);
      } catch {}
      apply();
    };
  }
  reduced.addEventListener("change", apply);
  // Back can restore a page without running its scripts again.
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) restorePreferences();
  });
  restorePreferences();

  function animate(
    node,
    frames,
    duration = 440,
    delay = 0,
    easing = "cubic-bezier(.2,.8,.2,1)",
  ) {
    if (!allowed() || !node.animate) return;
    const handle = node.animate(frames, {
      duration,
      delay,
      easing,
      fill: "backwards",
    });
    animations.add(handle);
    handle.onfinish = handle.oncancel = () => animations.delete(handle);
  }
  const rise = [
    { opacity: 0, transform: "translateY(13px)" },
    { opacity: 1, transform: "none" },
  ];
  const pop = [
    { opacity: 0, transform: "scale(.93)" },
    { opacity: 1, transform: "scale(1.02)", offset: 0.75 },
    { opacity: 1, transform: "none" },
  ];
  if (!location.hash && !scrollY) {
    document
      .querySelectorAll(".hero>div>*,.case>.tag,.case>h1,.case>.lead")
      .forEach((node, i) => animate(node, rise, 430, 55 * i));
    if (system) animate(system, pop, 630, 110);
  }
  if (system) {
    const caption = system.querySelector("figcaption");
    const original = caption.textContent;
    const circuit = system.querySelector(".circuit");
    system.querySelectorAll(".device").forEach((link) => {
      function describe() {
        caption.textContent = link.dataset.info;
      }
      function reset() {
        caption.textContent =
          system.querySelector(".device:focus")?.dataset.info || original;
      }
      link.addEventListener("pointerenter", describe);
      link.addEventListener("pointerleave", reset);
      link.addEventListener("focus", describe);
      link.addEventListener("blur", reset);
    });
    system.addEventListener("pointermove", (e) => {
      if (!allowed() || e.pointerType !== "mouse") return;
      const rect = system.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      circuit.style.transform = `translate(${x * 11}px,${y * 8}px) rotate(${x * 2}deg)`;
    });
    system.addEventListener(
      "pointerleave",
      () => (circuit.style.transform = ""),
    );
  }
  function illustrate(node) {
    node.querySelectorAll(".example>div").forEach((row, i) => {
      const check = row.querySelector(".icon-check");
      animate(row, row.matches(".result") ? pop : rise, 350, i * 220);
      if (check) animate(check, pop, 300, i * 220 + 250);
    });
    node.querySelectorAll(".sources span").forEach((field, i) => {
      animate(
        field,
        [
          { transform: `translate(${(i - 1) * 20}px,-10px)`, opacity: 0 },
          { transform: "none", opacity: 1 },
        ],
        430,
        200 + i * 70,
      );
    });
  }

  // Keep the real text intact for assistive technology, selection and GitHub updates.
  // A single frame loop draws only the visible numbers, never the underlying data.
  const counters = new Map();
  let counterFrame;
  function drawCounters(now) {
    counterFrame = null;
    for (const [node, start] of counters) {
      const progress = Math.max(0, (now - start) / 720);
      if (progress >= 1 || !allowed()) {
        delete node.dataset.frame;
        counters.delete(node);
        continue;
      }
      const ease = 1 - (1 - progress) ** 3;
      const value = node.textContent.replace(/^\d+/, (digits) =>
        String(Math.round(Number(digits) * ease)),
      );
      if (node.dataset.frame !== value) node.dataset.frame = value;
    }
    if (counters.size) counterFrame = requestAnimationFrame(drawCounters);
  }

  function visitCounters(entries) {
    for (const { target, isIntersecting, intersectionRatio } of entries) {
      if (!isIntersecting) {
        counters.delete(target);
        delete target.dataset.frame;
        delete target.dataset.seen;
      } else if (
        intersectionRatio >= 0.3 &&
        !target.dataset.seen &&
        allowed()
      ) {
        target.dataset.seen = "true";
        // Comparisons like 3 → 1 must never show a misleading intermediate ratio.
        if (/^\d+\+?$/.test(target.textContent)) {
          target.dataset.frame = target.textContent.replace(/^\d+/, "0");
          counters.set(target, performance.now());
          if (!counterFrame) counterFrame = requestAnimationFrame(drawCounters);
        } else animate(target, pop);
      }
    }
  }

  if ("IntersectionObserver" in window) {
    const visits = new IntersectionObserver(visitCounters, {
      threshold: [0, 0.3],
    });
    document
      .querySelectorAll("[data-counter]")
      .forEach((node) => visits.observe(node));
    const illustrations = new IntersectionObserver((entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) illustrate(entry.target);
    });
    document
      .querySelectorAll(".art")
      .forEach((node) => illustrations.observe(node));

    const photo = document.querySelector(".rank-print");
    if (photo) {
      let ready = true;
      new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) ready = true;
            else if (ready && entry.intersectionRatio >= 0.35) {
              ready = false;
              // Offset the corner pivot as the print shrinks. Hover owns transform.
              animate(
                photo,
                [
                  { scale: "1.32", rotate: "-4deg", translate: "-8% -13%" },
                  { scale: "1.22", rotate: "6deg", translate: "-6% -9%" },
                  { scale: "1.12", rotate: "-2deg", translate: "-3% -5%" },
                  { scale: "1.05", rotate: "3.5deg", translate: "-1% -2%" },
                  { scale: "0.99", rotate: "0.6deg", translate: "0% 0%" },
                  { scale: "1", rotate: "1.5deg", translate: "0% 0%" },
                ].map((frame) => ({ ...frame, easing: "ease-in-out" })),
                740,
                0,
                "linear",
              );
            }
          }
        },
        { threshold: [0, 0.35] },
      ).observe(photo);
    }

    const tracksScroll =
      CSS.supports("animation-timeline: view()") &&
      CSS.supports("animation-range: entry 0% exit 100%");
    // Older mobile browsers can still soften both edges without a scroll listener.
    const edges =
      !tracksScroll &&
      new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const visible = entry.intersectionRect.height;
            const full = Math.min(entry.boundingClientRect.height, innerHeight);
            entry.target.classList.toggle("at-edge", visible < full * 0.15);
          }
        },
        { threshold: [0, 0.025, 0.05, 0.1, 0.15, 0.2] },
      );
    document
      .querySelectorAll(
        [
          ".hero>div",
          ".system",
          ".case>h1",
          ".case>.lead",
          ".stats",
          ".feature .copy",
          ".gallery",
          ".pair article",
          "#more-work",
          ".row",
          ".reading section",
          ".photo",
          ".desk-paper",
          ".challenge",
          ".next",
          ".foot",
          ".current-note",
          "#work>h2",
          "#experience>h2",
          "#workshop>h2",
        ].join(","),
      )
      .forEach((node) => {
        if (tracksScroll) node.classList.add("scroll-paper");
        else {
          node.classList.add("scroll-fallback");
          edges.observe(node);
        }
      });
    if (system)
      new IntersectionObserver(([e]) =>
        system.classList.toggle("in-view", e.isIntersecting),
      ).observe(system);
  }
  // Batch geometry reads before writes. Both effects follow the scroll position,
  // so pausing or reversing a scroll also pauses or reverses the movement.
  const sheets = [...document.querySelectorAll(".pinned, #more-projects")].map(
    (sheet) => ({
      sheet,
      // The pocket stays in place even when the project list expands.
      anchor: sheet.querySelector(".folder-pocket") ?? sheet,
    }),
  );
  const prints = [
    ...document.querySelectorAll(
      ".system, .showcase, .art, .desk-paper, .photo .screens:not(:has(video))",
    ),
  ];
  const mobile = matchMedia("(max-width: 760px)");
  let frame = null;

  function updatePaper() {
    frame = null;
    const height = Math.max(innerHeight, 1);
    const changes = [];
    function track(node, property, value) {
      const next = value.toFixed(3);
      if (node.style.getPropertyValue(property) !== next)
        changes.push([node, property, next]);
    }
    for (const { sheet, anchor } of sheets) {
      const rect = anchor.getBoundingClientRect();
      const distance = Math.abs((rect.top + rect.bottom - height) / 2);
      // Hold full lift across the middle 10%, then ease down at either edge.
      const progress = Math.max(
        0,
        Math.min(1, (0.46 - distance / height) / 0.41),
      );
      track(sheet, "--lift", progress * progress * (3 - 2 * progress));
    }
    for (const print of prints) {
      const rect = print.getBoundingClientRect();
      if (rect.bottom < -50 || rect.top > height + 50) continue;
      const offset = (rect.top + rect.height / 2) / height - 0.5;
      track(print, "--tilt", Math.max(-1, Math.min(1, offset * 1.6)));
    }
    for (const [node, property, value] of changes)
      node.style.setProperty(property, value);
  }

  function queuePaper() {
    if (frame === null) frame = requestAnimationFrame(updatePaper);
  }
  const resize =
    "ResizeObserver" in window ? new ResizeObserver(queuePaper) : null;
  function syncPaper() {
    const tilt = mobile.matches && allowed();
    for (const print of prints) {
      print.classList.toggle("tilt-print", tilt);
      if (!tilt) print.style.removeProperty("--tilt");
    }
    if (tilt && (sheets.length || prints.length)) {
      addEventListener("scroll", queuePaper, { passive: true });
      addEventListener("resize", queuePaper);
      resize?.observe(document.body);
      queuePaper();
    } else {
      resize?.disconnect();
      removeEventListener("scroll", queuePaper);
      removeEventListener("resize", queuePaper);
      cancelAnimationFrame(frame);
      frame = null;
      for (const { sheet } of sheets) sheet.style.removeProperty("--lift");
    }
  }
  mobile.addEventListener("change", syncPaper);
  document.addEventListener("motionchange", syncPaper);
  syncPaper();
  document.querySelectorAll("details").forEach((el) =>
    el.addEventListener("toggle", () => {
      if (el.open && el.id === "more-projects") {
        el.querySelectorAll(".entry").forEach((entry, i) =>
          animate(entry, rise, 360, 80 + i * 75),
        );
      } else if (el.open)
        for (const child of el.children)
          if (!child.matches("summary")) animate(child, rise, 260);
    }),
  );
})();
