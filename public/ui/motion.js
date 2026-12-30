(() => {
  const root = document.documentElement;
  const button = document.getElementById("motion");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const system = document.querySelector(".system");
  const animations = new Set();
  let paused = false;
  let smoothWhenReduced = false;
  try {
    smoothWhenReduced = localStorage.getItem("ivan-smooth-scroll") === "on";
    paused = localStorage.getItem("ivan-motion") === "off";
  } catch {}
  const allowed = () => !reduced.matches && !paused;
  function apply() {
    root.dataset.motion = allowed() ? "on" : "off";
    // A visitor can opt into section scrolling without enabling decorative motion.
    const smooth = reduced.matches ? smoothWhenReduced : allowed();
    root.dataset.scroll = smooth ? "smooth" : "instant";
    button.title = reduced.matches
      ? (smooth ? "Disable smooth scrolling" : "Enable smooth scrolling")
      : (paused ? "Enable animations" : "Pause animations");
    button.setAttribute("aria-label", button.title);
    if (!allowed()) {
      for (const animation of animations) animation.cancel();
      if (system) system.querySelector(".circuit").style.transform = "";
    }
    document.dispatchEvent(new Event("motionchange"));
  }
  button.onclick = () => {
    if (reduced.matches) {
      smoothWhenReduced = !smoothWhenReduced;
      try {
        localStorage.setItem("ivan-smooth-scroll", smoothWhenReduced ? "on" : "off");
      } catch {}
      apply();
      return;
    }
    paused = !paused;
    try {
      localStorage.setItem("ivan-motion", paused ? "off" : "on");
    } catch {}
    apply();
  };
  reduced.addEventListener("change", apply);
  apply();

  function animate(node, frames, duration = 440, delay = 0) {
    if (!allowed() || !node.animate) return;
    const handle = node.animate(frames, {
      duration,
      delay,
      easing: "cubic-bezier(.2,.8,.2,1)",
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
  function count(node) {
    const end = node.textContent;
    const value = parseInt(end, 10);
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, Math.max(0, (now - start) / 750));
      if (t === 1 || !allowed()) {
        node.textContent = end;
        return;
      }
      node.textContent = end.replace(
        /^\d+/,
        String(Math.round(value * (1 - (1 - t) ** 3))),
      );
      requestAnimationFrame(tick);
    }
    if (allowed()) requestAnimationFrame(tick);
  }
  function reveal(node) {
    if (node.matches(".highlights"))
      node.querySelectorAll("[data-counter]").forEach(count);
    else if (node.matches(".art")) {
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
    } else animate(node, rise);
  }
  if ("IntersectionObserver" in window) {
    const once = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            once.unobserve(e.target);
            reveal(e.target);
          }
      },
      { rootMargin: "0px 0px -4% 0px" },
    );
    document
      .querySelectorAll(
        ".highlights,.art,.feature,.row,.reading section,.stats,.foot,#work>h2,#experience>h2",
      )
      .forEach((node) => once.observe(node));
    if (system)
      new IntersectionObserver(([e]) =>
        system.classList.toggle("in-view", e.isIntersecting),
      ).observe(system);
  }
  document.querySelectorAll("details").forEach((el) =>
    el.addEventListener("toggle", () => {
      if (el.open)
        for (const child of el.children)
          if (!child.matches("summary")) animate(child, rise, 260);
    }),
  );
})();
