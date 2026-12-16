// Adapted from Pankaj Parashar's https://css-tricks.com/reading-position-indicator/
(() => {
  const progress = document.getElementById("progress");
  const navbar = document.getElementById("navbar");

  function updatePosition() {
    progress.value = window.scrollY;
  }

  function measure() {
    const top = navbar.getBoundingClientRect().height + "px";
    if (document.body.classList.contains("fixed-top-nav")) document.body.style.paddingTop = top;
    progress.style.top = top;
    progress.max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    updatePosition();
  }

  measure();
  window.addEventListener("scroll", updatePosition, { passive: true });
  window.addEventListener("resize", measure);
  if ("ResizeObserver" in window) {
    // Images, equations and expanding sections can change the page height after load.
    new ResizeObserver(measure).observe(document.body);
  } else {
    window.addEventListener("load", measure);
  }
})();
