// Runs before the first paint, so the page never flashes in the wrong theme.
// It is a file because the Content-Security-Policy blocks inline scripts.
(() => {
  let theme;
  try {
    theme = localStorage.getItem("theme");
  } catch {
    // Storage is blocked: use the default.
  }
  document.documentElement.dataset.theme = theme === "light" ? "light" : "dark";
})();
