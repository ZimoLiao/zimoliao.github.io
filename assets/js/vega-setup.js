document.querySelectorAll("pre>code.language-vega_lite").forEach((code) => {
  const spec = JSON.parse(code.textContent);
  const element = document.createElement("div");
  element.classList.add("vega-lite");
  code.parentElement.classList.add("unloaded");
  code.parentElement.after(element);

  function render(theme) {
    vegaEmbed(element, spec, theme === "dark" ? { theme: "dark" } : {});
  }

  render(determineComputedTheme());
  window.addEventListener("themechange", ({ detail }) => render(detail));
});
