const ninjaKeys = document.querySelector("ninja-keys");
ninjaKeys.classList.toggle("dark", determineComputedTheme() === "dark");
window.addEventListener("themechange", ({ detail }) => ninjaKeys.classList.toggle("dark", detail === "dark"));

const openSearchModal = () => {
  // collapse navbarNav if expanded on mobile
  const $navbarNav = $("#navbarNav");
  if ($navbarNav.hasClass("show")) {
    $navbarNav.collapse("hide");
  }
  ninjaKeys.open();
};
