// A paper thumbnail already fills the text column on phones. Use the full width on tap.
mediumZoom("[data-zoomable]").on("open", ({ target, detail }) => {
  const mobileMargin = target.matches(".preview") ? 0 : 24;
  detail.zoom.update({
    margin: window.innerWidth >= 768 ? 96 : mobileMargin,
    background: getComputedStyle(document.documentElement).getPropertyValue("--global-bg-color") + "ee",
  });
});
