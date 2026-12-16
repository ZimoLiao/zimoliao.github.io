import { highlightSearchTerm } from "./highlight-search-term.js";

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("bibsearch");
  const empty = document.getElementById("bibsearch-empty");
  const headings = document.querySelectorAll(".publications-year-toc h2.bibliography");
  const entries = document.querySelectorAll("ol.bibliography > li");

  function filterItems() {
    const search = input.value.trim().toLowerCase();
    highlightSearchTerm({ search, selector: "ol.bibliography > li" });

    let matches = 0;
    for (const entry of entries) {
      // Include DOI and repository paths so project names such as RVMD are searchable.
      const match =
        entry.textContent.toLowerCase().includes(search) ||
        Array.from(entry.querySelectorAll(".links a[href]")).some((link) => link.href.toLowerCase().includes(search));
      entry.hidden = !match;
      if (match) matches++;
    }

    for (const heading of headings) {
      const list = heading.nextElementSibling;
      const hasMatches = list.querySelector("li:not([hidden])");
      heading.hidden = list.hidden = !hasMatches;
    }
    empty.hidden = !search || matches > 0;
  }

  function readHash() {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    const isYear = Array.from(headings).some((heading) => heading.textContent.trim() === hash);
    input.value = isYear ? "" : hash;
    filterItems();
  }

  input.addEventListener("input", filterItems);
  empty.querySelector("button").addEventListener("click", () => {
    input.value = "";
    filterItems();
    input.focus();
  });
  window.addEventListener("hashchange", readHash);
  readHash();
});
