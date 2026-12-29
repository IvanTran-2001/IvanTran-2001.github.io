(() => {
  const gallery = document.querySelector(".gallery");
  const frames = [...gallery.querySelectorAll(".slide")];
  const controls = gallery.querySelector(".gallery-controls");
  const label = controls.querySelector("span");
  const play = controls.querySelector(".autoplay");
  let current = 0,
    paused = false,
    visible = false,
    hover = false,
    timer;
  const motion = () => document.documentElement.dataset.motion === "on";
  function show(step) {
    frames[current].hidden = true;
    current = (current + step + frames.length) % frames.length;
    frames[current].hidden = false;
    label.textContent = frames[current].dataset.title;
  }
  function schedule() {
    clearTimeout(timer);
    play.hidden = !motion();
    play.classList.toggle("paused", paused);
    play.title = paused ? "Play slideshow" : "Pause slideshow";
    play.setAttribute("aria-label", play.title);
    label.setAttribute("aria-live", paused || !motion() ? "polite" : "off");
    if (!paused && visible && !hover && motion() && !document.hidden) {
      timer = setTimeout(() => {
        show(1);
        schedule();
      }, 5500);
    }
  }
  const demo = document.querySelector("#walkthrough");
  if (demo) {
    const video = demo.querySelector("video");
    demo.addEventListener("toggle", () => {
      if (!demo.open) video.pause();
    });
    video.addEventListener("play", () => {
      paused = true;
      schedule();
    });
  }
  controls.hidden = false;
  controls.querySelectorAll("[data-step]").forEach(
    (btn) =>
      (btn.onclick = () => {
        paused = true;
        schedule();
        show(Number(btn.dataset.step));
      }),
  );
  play.onclick = () => {
    paused = !paused;
    schedule();
  };
  gallery.addEventListener("focusin", (e) => {
    if (e.target !== play) {
      paused = true;
      schedule();
    }
  });
  gallery.addEventListener("click", (e) => {
    if (e.target.matches("img")) {
      paused = true;
      schedule();
    }
  });
  gallery.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") {
      hover = true;
      schedule();
    }
  });
  gallery.addEventListener("pointerleave", () => {
    hover = false;
    schedule();
  });
  document.addEventListener("visibilitychange", schedule);
  document.addEventListener("motionchange", schedule);
  if ("IntersectionObserver" in window)
    new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.4;
        schedule();
      },
      { threshold: [0, 0.4] },
    ).observe(gallery);
  schedule();
})();
