const KEY = "jh-theme";

export function readStoredTheme(value) {
  return value === "light" ? "light" : "dark";
}

export function nextTheme(theme) {
  return theme === "dark" ? "light" : "dark";
}

function readThemeFromStorage() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function writeThemeToStorage(value) {
  try {
    localStorage.setItem(KEY, value);
  } catch {
    /* private mode or blocked storage — keep in-memory theme only */
  }
}

export function applyTheme(theme) {
  const next = readStoredTheme(theme);
  document.documentElement.dataset.theme = next;
  writeThemeToStorage(next);
  const wordmark = document.querySelector("[data-wordmark]");
  if (wordmark) wordmark.src = next === "dark" ? "./figure/logo/JH_design_wordmark.png" : "./figure/logo/JH_design_wordmark_dark.png";
}

export function initTheme() {
  applyTheme(readStoredTheme(readThemeFromStorage()));
  document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
    applyTheme(nextTheme(document.documentElement.dataset.theme));
  });
}
