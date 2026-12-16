// Keep the CSS cover until the browser can play a decorative background.
(() => {
  const video = document.querySelector(".about-background-video");
  const desktop = window.matchMedia("(min-width: 992px) and (prefers-reduced-motion: no-preference)");

  function update() {
    if (!desktop.matches || navigator.connection?.saveData) {
      if (video.hasAttribute("src")) {
        video.removeAttribute("src");
        video.load();
      }
    } else if (document.hidden) {
      video.pause();
    } else {
      if (!video.hasAttribute("src")) video.src = video.dataset.src;
      video.play().catch(() => {});
    }
  }

  desktop.addEventListener("change", update);
  navigator.connection?.addEventListener?.("change", update);
  document.addEventListener("visibilitychange", update);
  update();
})();
