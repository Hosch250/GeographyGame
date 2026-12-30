// Sets the colour theme before the page paints, so a light-mode player never sees a flash of dark. The choice is
// saved by PageThemeHook.cs; with no saved choice the page follows the system setting.
(function () {
  var theme;
  try {
    theme = localStorage.getItem("geographygame.theme");
  } catch (e) {
    theme = null;
  }
  if (theme !== "light" && theme !== "dark") {
    theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  document.documentElement.dataset.theme = theme;
})();
