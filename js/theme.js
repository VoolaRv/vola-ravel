/* =========================================================
   AURELIA MUSIC — Theme switcher (light / dark), pure JS.
   Persists choice in localStorage, falls back to the
   visitor's OS preference on first visit.
   ========================================================= */

const THEME_STORAGE_KEY = "aurelia-theme";

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const toggleBtn = document.getElementById("themeToggle");
  if (toggleBtn) {
    toggleBtn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
  }
  document.dispatchEvent(new CustomEvent("aurelia:themechange", { detail: { theme } }));
}

function setTheme(theme) {
  localStorage.setItem(THEME_STORAGE_KEY, theme);
  applyTheme(theme);
}

function detectInitialTheme() {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === "dark" || saved === "light") return saved;
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  return prefersLight ? "light" : "dark";
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(detectInitialTheme());

  const toggleBtn = document.getElementById("themeToggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      setTheme(current === "dark" ? "light" : "dark");
    });
  }

  // Follow the OS preference live, unless the visitor picked a theme themselves.
  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: light)").addEventListener("change", (e) => {
      if (!localStorage.getItem(THEME_STORAGE_KEY)) {
        applyTheme(e.matches ? "light" : "dark");
      }
    });
  }
});
