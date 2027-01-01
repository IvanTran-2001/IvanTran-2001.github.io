(() => {
  const gallery = document.querySelector(".gallery");
  const frames = [...gallery.querySelectorAll(".slide")];
  const controls = gallery.querySelector(".gallery-controls");
  const label = controls.querySelector(".slide-name");
  const count = controls.querySelector(".slide-count");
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
    count.textContent = current + 1 + " / " + frames.length;
  }
  function schedule() {
    clearTimeout(timer);
    play.hidden = !motion();
    play.classList.toggle("paused", paused);
    play.title = paused ? "Play slideshow" : "Pause slideshow";
    play.setAttribute("aria-label", play.title);
    count.setAttribute("aria-live", paused || !motion() ? "polite" : "off");
    label.setAttribute("aria-live", paused || !motion() ? "polite" : "off");
    if (
      !demo?.open &&
      !paused &&
      visible &&
      !hover &&
      motion() &&
      !document.hidden
    ) {
      timer = setTimeout(() => {
        show(1);
        schedule();
      }, 5500);
    }
  }
  const demo = document.querySelector("#walkthrough");
  if (demo?.showModal) {
    const trigger = gallery.querySelector(".watch-demo");
    const video = demo.querySelector("video");
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.removeAttribute("aria-description");
    trigger.title = "Watch FriendChise in 31 seconds";
    trigger.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey)
        return;
      event.preventDefault();
      demo.showModal();
      if (video.ended) video.currentTime = 0;
      video.play().catch(() => {}); // Native controls remain available.
      schedule();
    });
    demo.querySelector(".demo-heading button").onclick = () => demo.close();
    demo.addEventListener("click", (event) => {
      if (event.target === demo) demo.close();
    });
    demo.addEventListener("close", () => {
      video.pause();
      schedule();
    });
  }
  controls.hidden = false;
  for (const button of controls.querySelectorAll("[data-step]")) {
    button.onclick = () => {
      paused = true;
      schedule();
      show(Number(button.dataset.step));
    };
  }
  controls.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
      return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    controls.querySelector(`[aria-keyshortcuts="${event.key}"]`).click();
  });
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
