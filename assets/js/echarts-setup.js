document.querySelectorAll("pre>code.language-echarts").forEach((code) => {
  const options = JSON.parse(code.textContent);
  const element = document.createElement("div");
  element.classList.add("echarts");
  code.parentElement.classList.add("unloaded");
  code.parentElement.after(element);

  let chart;
  function render(theme) {
    chart?.dispose();
    chart = echarts.init(element, theme === "dark" ? "dark-fresh-cut" : undefined);
    chart.setOption(options);
  }

  render(determineComputedTheme());
  window.addEventListener("resize", () => chart.resize());
  window.addEventListener("themechange", ({ detail }) => render(detail));
});
