document.querySelectorAll("pre>code.language-diff2html").forEach((code) => {
  const diff = code.textContent;
  const element = document.createElement("div");
  element.classList.add("diff2html");
  code.parentElement.classList.add("unloaded");
  code.parentElement.after(element);

  function render(colorScheme) {
    element.replaceChildren();
    new Diff2HtmlUI(element, diff, { colorScheme, drawFileList: true, highlight: true, matching: "lines" }).draw();
  }

  render(determineComputedTheme());
  window.addEventListener("themechange", ({ detail }) => render(detail));
});
