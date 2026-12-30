const storageKey = "niusha-theme";

// Override the HTML's dark default before first paint only for a saved light preference.
export const themeScript = `try {
  if (localStorage.getItem("${storageKey}") === "light") {
    document.documentElement.dataset.theme = "light";
  }
} catch {}`;

export function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem(storageKey, theme);
  } catch {
    // Keep switching available when browser storage is disabled.
  }
}
