(function () {
  const THEME_KEY = "wdb015_theme";

  function getPreferredTheme() {
    try {
      const storedTheme = localStorage.getItem(THEME_KEY);
      if (storedTheme === "light" || storedTheme === "dark") {
        return storedTheme;
      }
    } catch (error) {
      // Ignore storage failures.
    }

    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }

  function updateButtons(theme) {
    document.querySelectorAll("[data-theme-value]").forEach((button) => {
      const isActive = button.dataset.themeValue === theme;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  function applyTheme(theme, persist) {
    document.documentElement.dataset.theme = theme;
    updateButtons(theme);

    if (!persist) return;

    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      // Ignore storage failures.
    }
  }

  function init() {
    applyTheme(getPreferredTheme(), false);

    document.querySelectorAll("[data-theme-value]").forEach((button) => {
      button.addEventListener("click", () => {
        applyTheme(button.dataset.themeValue, true);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
