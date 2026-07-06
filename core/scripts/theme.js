// theme.js

const STORAGE_KEY = "theme";
const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

let initialized = false;
let currentTheme = "light";
let userOverride = false;

/**
 * Initialize theme system
 */
export function initTheme() {
  if (initialized) return;
  initialized = true;

  const savedTheme = getStoredTheme();

  // User override exists
  if (savedTheme) {
    userOverride = true;
    applyTheme(savedTheme);
  } else {
    userOverride = false;
    applyTheme(getSystemTheme());
  }

  // Listen for OS theme changes
  mediaQuery.addEventListener("change", handleSystemThemeChange);

  // Sync across tabs
  window.addEventListener("storage", handleStorageChange);
}

/**
 * Toggle between light and dark
 */
export function toggleTheme() {
  const nextTheme = currentTheme === "dark" ? "light" : "dark";

  setTheme(nextTheme);
}

/**
 * Force specific theme
 */
export function setTheme(theme) {
  const normalizedTheme = theme === "dark" ? "dark" : "light";

  userOverride = true;

  applyTheme(normalizedTheme);
  saveTheme(normalizedTheme);
}

/**
 * Revert back to system preference
 */
export function useSystemTheme() {
  userOverride = false;

  removeStoredTheme();
  applyTheme(getSystemTheme());
}

/**
 * Get current theme
 */
export function getTheme() {
  return currentTheme;
}

/**
 * Apply theme to DOM
 * Private helper
 */
function applyTheme(theme) {
  currentTheme = theme;

  document.documentElement.setAttribute("data-theme", theme);
}

/**
 * Get OS preference
 * Private helper
 */
function getSystemTheme() {
  return mediaQuery.matches ? "dark" : "light";
}

/**
 * Handle OS theme changes
 */
function handleSystemThemeChange(event) {
  // Only apply if user has not overridden
  if (userOverride) return;

  applyTheme(event.matches ? "dark" : "light");
}

/**
 * Sync theme changes across tabs
 */
function handleStorageChange(event) {
  if (event.key !== STORAGE_KEY) return;

  // Another tab removed preference
  if (event.newValue === null) {
    userOverride = false;
    applyTheme(getSystemTheme());
    return;
  }

  // Another tab changed preference
  userOverride = true;

  const theme = event.newValue === "dark" ? "dark" : "light";

  applyTheme(theme);
}

/**
 * Read localStorage safely
 */
function getStoredTheme() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);

    if (value === "dark" || value === "light") {
      return value;
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * Save localStorage safely
 */
function saveTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Ignore storage failures
  }
}

/**
 * Remove localStorage safely
 */
function removeStoredTheme() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage failures
  }
}
