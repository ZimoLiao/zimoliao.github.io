// Has to be in the head tag, otherwise a flicker effect will occur.

// Toggle through light, dark, and system theme settings.
let toggleThemeSetting = () => {
  let themeSetting = determineThemeSetting();
  if (themeSetting == "system") {
    setThemeSetting("light");
  } else if (themeSetting == "light") {
    setThemeSetting("dark");
  } else {
    setThemeSetting("system");
  }
};

// Change the theme setting and apply the theme.
let setThemeSetting = (themeSetting) => {
  localStorage.setItem("theme", themeSetting);

  document.documentElement.setAttribute("data-theme-setting", themeSetting);

  applyTheme();
};

// Apply the computed dark or light theme to the website.
let applyTheme = () => {
  let theme = determineComputedTheme();

  transTheme();
  setHighlight(theme);

  document.documentElement.setAttribute("data-theme", theme);

  setTableTheme(theme);
  window.dispatchEvent(new CustomEvent("themechange", { detail: theme }));
};

function setTableTheme(theme) {
  for (const table of document.querySelectorAll("table")) {
    table.classList.toggle("table-dark", theme === "dark");
  }
}

// The first theme check runs in the head, before the tables exist.
document.addEventListener("DOMContentLoaded", () => {
  setTableTheme(determineComputedTheme());
  for (const table of document.querySelectorAll("table")) {
    if (!table.closest(".news, .card, .archive, code")) {
      table.dataset.toggle = "table";
      table.classList.add("table-hover");
    }
  }
});

let setHighlight = (theme) => {
  const light = document.getElementById("highlight_theme_light");
  const dark = document.getElementById("highlight_theme_dark");
  if (!light || !dark) return;
  light.media = theme === "dark" ? "none" : "";
  dark.media = theme === "dark" ? "" : "none";
};

let transTheme = () => {
  document.documentElement.classList.add("transition");
  window.setTimeout(() => {
    document.documentElement.classList.remove("transition");
  }, 500);
};

// Determine the expected state of the theme toggle, which can be "dark", "light", or
// "system". Default is "system".
let determineThemeSetting = () => {
  let themeSetting = localStorage.getItem("theme");
  if (themeSetting != "dark" && themeSetting != "light" && themeSetting != "system") {
    themeSetting = "system";
  }
  return themeSetting;
};

// Determine the computed theme, which can be "dark" or "light". If the theme setting is
// "system", the computed theme is determined based on the user's system preference.
let determineComputedTheme = () => {
  let themeSetting = determineThemeSetting();
  if (themeSetting == "system") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  return themeSetting;
};

let initTheme = () => {
  let themeSetting = determineThemeSetting();

  setThemeSetting(themeSetting);

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("light-toggle")?.addEventListener("click", toggleThemeSetting);
  });
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme);
};
