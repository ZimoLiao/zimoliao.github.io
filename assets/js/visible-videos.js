// Native controls remain available if autoplay is disabled or the browser blocks it.
(() => {
  if (!("IntersectionObserver" in window)) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const visible = new Set();
  const manuallyPaused = new WeakSet();

  function update(video) {
    if (document.hidden || reducedMotion.matches || navigator.connection?.saveData) {
      video.pause();
    } else if (!manuallyPaused.has(video)) {
      video.play().catch(() => {});
    }
  }

  const observer = new IntersectionObserver((entries) => {
    for (const { target: video, isIntersecting } of entries) {
      if (isIntersecting) {
        visible.add(video);
        update(video);
      } else {
        visible.delete(video);
        video.pause();
      }
    }
  });

  for (const video of document.querySelectorAll(".gallery-media video, .solver-cases video")) {
    video.addEventListener("pause", () => {
      if (visible.has(video) && !document.hidden && !reducedMotion.matches) manuallyPaused.add(video);
    });
    video.addEventListener("play", () => manuallyPaused.delete(video));
    observer.observe(video);
  }

  document.addEventListener("visibilitychange", () => visible.forEach(update));
  reducedMotion.addEventListener("change", () => visible.forEach(update));
})();
