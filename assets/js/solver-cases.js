const showcase = document.querySelector(".solver-cases");
const picker = showcase.querySelector(".case-picker");
const controls = picker.querySelectorAll("button");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function showCase(selected) {
  for (const button of controls) {
    const figure = document.getElementById(button.getAttribute("aria-controls"));
    const active = button === selected;
    button.setAttribute("aria-pressed", String(active));
    figure.hidden = !active;
    for (const film of figure.querySelectorAll("video")) {
      if (!active) film.pause();
      else if (!reduceMotion.matches && !navigator.connection?.saveData) film.play().catch(() => {});
    }
  }
}

for (const button of controls) button.addEventListener("click", () => showCase(button));
showCase(controls[0]);
picker.hidden = false;

(() => {
  const popup = document.createElement("aside");
  popup.className = "solver-note";
  popup.hidden = true;
  document.body.append(popup);
  let active, timer;
  function close() {
    clearTimeout(timer);
    active?.setAttribute("aria-expanded", "false");
    active = null;
    popup.hidden = true;
  }
  function position() {
    if (!active) return;
    const r = active.getBoundingClientRect();
    const above = r.top - 36,
      below = innerHeight - r.bottom - 24;
    popup.style.maxHeight = Math.max(above, below) + "px";
    popup.style.left = Math.max(10, Math.min(r.left - 50, document.documentElement.clientWidth - popup.offsetWidth - 10)) + "px";
    popup.style.top = (below >= above ? r.bottom + 12 : r.top - popup.offsetHeight - 24) + "px";
  }
  function show(link) {
    clearTimeout(timer);
    if (active === link) return;
    close();
    active = link;
    link.setAttribute("aria-expanded", "true");
    const note = document.querySelector(link.hash).cloneNode(true);
    note.querySelector(".note-back").remove();
    popup.replaceChildren(...note.childNodes);
    popup.hidden = false;
    popup.scrollTop = 0;
    position();
  }
  function leave() {
    clearTimeout(timer);
    timer = setTimeout(close, 250);
  }
  for (const link of document.querySelectorAll(".note-ref")) {
    link.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") show(link);
    });
    link.addEventListener("pointerleave", (e) => {
      if (e.pointerType === "mouse") leave();
    });
    link.addEventListener("focus", () => show(link));
    link.addEventListener("keydown", (e) => {
      if (active !== link || e.key !== "Tab" || e.shiftKey) return;
      const target = popup.querySelector("a");
      if (target) {
        e.preventDefault();
        target.focus({ preventScroll: true });
      }
    });
    link.addEventListener("click", (e) => {
      e.preventDefault();
      show(link);
    });
  }
  popup.addEventListener("pointerenter", () => clearTimeout(timer));
  popup.addEventListener("pointerleave", leave);
  function dismiss(e) {
    if (e.target !== active && !popup.contains(e.target)) close();
  }
  document.addEventListener("pointerdown", dismiss);
  document.addEventListener("focusin", dismiss);
  document.addEventListener("keydown", (e) => {
    if (!active) return;
    if (e.key === "Escape") {
      if (popup.contains(document.activeElement)) active.focus({ preventScroll: true });
      close();
    } else if (e.key === "Tab" && popup.contains(e.target)) {
      active.focus({ preventScroll: true });
      if (e.shiftKey) e.preventDefault();
    }
  });
  window.addEventListener("resize", position);
  window.addEventListener(
    "scroll",
    () => {
      if (!active) return;
      const rect = active.getBoundingClientRect();
      const top = document.querySelector(".fixed-top.navbar")?.getBoundingClientRect().bottom || 0;
      if (rect.top < top || rect.bottom > innerHeight) close();
      else position();
    },
    { passive: true }
  );
})();
