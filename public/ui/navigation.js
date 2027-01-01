(() => {
  const root = document.documentElement;
  const closeFolder = document.querySelector(".folder-close");
  if (closeFolder) {
    const folder = closeFolder.closest("details");
    closeFolder.hidden = false;
    closeFolder.onclick = () => {
      folder.open = false;
      folder.querySelector("summary").focus({ preventScroll: true });
      if (folder.getBoundingClientRect().top < 72)
        folder
          .querySelector("summary")
          .scrollIntoView({ block: "center", behavior: "instant" });
    };
  }
  const theme = document.querySelector("#theme");
  function setTheme(dark) {
    root.dataset.theme = dark ? "dark" : "light";
    theme.title = dark ? "Use light mode" : "Use dark mode";
    theme.setAttribute("aria-label", theme.title);
  }
  setTheme(root.dataset.theme === "dark");
  theme.onclick = () => {
    setTheme(root.dataset.theme !== "dark");
    try {
      localStorage.setItem("ivan-theme", root.dataset.theme);
    } catch {}
  };
  document.querySelector(".preferences").hidden = false;
  const header = document.querySelector("header");
  const menu = document.querySelector("#menu");
  const small = matchMedia("(max-width:760px)");
  const nav = document.querySelector("#main-nav");
  function displayMenu(open) {
    menu.hidden = !small.matches;
    menu.setAttribute("aria-expanded", String(open));
    nav.hidden = small.matches && !open;
  }
  displayMenu(false);
  small.addEventListener("change", () => displayMenu(false));
  menu.onclick = () => {
    displayMenu(nav.hidden);
    if (!nav.hidden) nav.querySelector("a").focus();
  };
  header.addEventListener("click", (e) => {
    if (small.matches && e.target.closest("a")) displayMenu(false);
  });
  document.addEventListener("click", (e) => {
    if (small.matches && !header.contains(e.target)) displayMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (small.matches && e.key === "Escape" && !nav.hidden) {
      displayMenu(false);
      menu.focus();
    }
  });
  header.addEventListener("focusout", (e) => {
    if (small.matches && e.relatedTarget && !header.contains(e.relatedTarget))
      displayMenu(false);
  });
  // Keep native history and modified clicks. Animate only local fragment navigation.
  let frame = null;
  function cancelScroll() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
  }
  for (const type of [
    "wheel",
    "touchstart",
    "pointerdown",
    "keydown",
    "popstate",
    "pagehide",
    "motionchange",
  ]) {
    (type === "motionchange" ? document : window).addEventListener(
      type,
      cancelScroll,
      { passive: true },
    );
  }
  function goTo(target) {
    cancelScroll();
    const start = scrollY;
    const destination = () =>
      Math.max(
        0,
        Math.min(
          root.scrollHeight - innerHeight,
          target.getBoundingClientRect().top +
            scrollY -
            header.offsetHeight -
            18,
        ),
      );
    const distance = Math.abs(destination() - start);
    if (root.dataset.scroll === "instant" || distance < 2) {
      window.scrollTo({ top: destination(), behavior: "instant" });
      return;
    }
    const duration = Math.min(1650, 650 + distance * 0.32);
    const began = performance.now();
    function step(now) {
      const t = Math.min(1, Math.max(0, (now - began) / duration));
      const ease = (1 - Math.cos(Math.PI * t)) / 2;
      window.scrollTo({
        top: start + (destination() - start) * ease,
        behavior: "instant",
      });
      frame = t < 1 ? requestAnimationFrame(step) : null;
    }
    frame = requestAnimationFrame(step);
  }
  function expandTarget() {
    const target = document.getElementById(location.hash.slice(1));
    const details = target?.closest("details");
    if (details && !details.open) {
      details.open = true;
      goTo(target);
    }
  }
  document.addEventListener("click", (e) => {
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    )
      return;
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor || anchor.target || anchor.hasAttribute("download")) return;
    const target = document.getElementById(anchor.hash.slice(1));
    if (!target) return;
    if (location.hash !== anchor.hash) {
      try {
        history.pushState(null, "", anchor.hash);
      } catch {
        return;
      } // Allow normal anchor navigation in restricted viewers.
    }
    e.preventDefault();
    const details = target.closest("details");
    if (details) details.open = true;
    // Move keyboard focus to the destination without an intermediate jump.
    const focus = target.matches("details")
      ? target.querySelector("summary")
      : target;
    if (focus.tabIndex < 0 && !focus.hasAttribute("tabindex")) {
      focus.setAttribute("tabindex", "-1");
      focus.addEventListener("blur", () => focus.removeAttribute("tabindex"), {
        once: true,
      });
    }
    focus.focus({ preventScroll: true });
    goTo(target);
  });
  expandTarget();
  window.addEventListener("hashchange", expandTarget);

  // Without JavaScript the extra links remain visible.
  const extraLinks = document.querySelector("#extra-links");
  if (extraLinks) {
    const toggle = document.querySelector('[aria-controls="extra-links"]');
    toggle.hidden = false;
    extraLinks.hidden = true;
    toggle.onclick = () => {
      extraLinks.hidden = !extraLinks.hidden;
      toggle.setAttribute("aria-expanded", String(!extraLinks.hidden));
    };
    extraLinks.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        toggle.click();
        toggle.focus();
      }
    });
  }

  const bar = document.querySelector(".progress");
  const groups = [
    ...document.querySelectorAll(".bar nav,.rail,.reading nav"),
  ].map((nav) => {
    const items = [...nav.querySelectorAll('a[href^="#"]')]
      .map((a) => [a, document.getElementById(a.hash.slice(1))])
      .filter(([, section]) => section);
    return { items, current: null, nav };
  });
  let requested = false;
  function update() {
    requested = false;
    const total = root.scrollHeight - innerHeight;
    const ratio = total > 0 ? Math.max(0, Math.min(1, scrollY / total)) : 0;
    bar.style.transform = "scaleX(" + ratio + ")";
    const line = header.offsetHeight + Math.min(130, innerHeight * 0.2);
    for (const group of groups) {
      let active = null;
      for (const [a, section] of group.items) {
        if (section.getBoundingClientRect().top <= line || ratio >= 0.999)
          active = a;
      }
      if (active === group.current) continue;
      group.current?.removeAttribute("aria-current");
      active?.setAttribute("aria-current", "location");
      group.current = active;
      if (
        group.nav.matches(".reading nav") &&
        active &&
        group.nav.scrollHeight > group.nav.clientHeight
      )
        group.nav.scrollTop = active.offsetTop - group.nav.clientHeight / 2;
    }
  }
  function queue() {
    if (!requested) {
      requested = true;
      requestAnimationFrame(update);
    }
  }
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  if ("ResizeObserver" in window)
    new ResizeObserver(queue).observe(document.body);
  update();
})();
