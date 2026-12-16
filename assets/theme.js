"use strict";

/* Light or dark theme. Without a saved choice the page follows the system setting (prefers-color-scheme in
   style.css); the button stores an explicit choice. Loaded in <head> without defer, so the saved theme is set
   before the first paint and the page never flashes white in dark mode. */
(function () {
  const KEY = "dc-theme";
  const root = document.documentElement;
  const media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(value) {
    try { localStorage.setItem(KEY, value); } catch (e) { /* private mode: the choice lasts until the page is left */ }
  }
  function isDark() {
    const theme = root.dataset.theme;
    if (theme === "dark" || theme === "light") return theme === "dark";
    return !!(media && media.matches);
  }

  window.dcIsDark = isDark;   // the page script picks the matching screenshot
  const changed = () => document.dispatchEvent(new Event("dc-theme"));

  const initial = saved();
  if (initial === "dark" || initial === "light") root.dataset.theme = initial;

  const LABELS = {
    pl: { dark: "Włącz tryb ciemny", light: "Włącz tryb jasny" },
    en: { dark: "Switch to dark mode", light: "Switch to light mode" },
  };

  function update(button) {
    const dark = isDark();
    const texts = LABELS[root.lang === "en" ? "en" : "pl"];
    const label = dark ? texts.light : texts.dark;
    button.setAttribute("aria-label", label);
    button.title = label;
    button.setAttribute("aria-pressed", String(dark));
  }

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("theme");
    if (!button) return;
    update(button);
    button.addEventListener("click", () => {
      const next = isDark() ? "light" : "dark";
      root.dataset.theme = next;
      save(next);
      update(button);
      changed();
    });
    if (media && media.addEventListener) media.addEventListener("change", () => { update(button); changed(); });
    // the language switch changes <html lang>: keep the button's label in the same language
    new MutationObserver(() => update(button)).observe(root, { attributes: true, attributeFilter: ["lang"] });
  });
})();
