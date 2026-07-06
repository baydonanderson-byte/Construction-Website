// lifecycle.js

/**
 * Initialize a page module
 */
export async function initPage(pageModule) {
  if (pageModule && typeof pageModule.init === "function") {
    await pageModule.init();
  }
}

/**
 * Destroy current page module
 */
export async function destroyPage() {
  if (window.Page && typeof window.Page.destroy === "function") {
    await window.Page.destroy();
  }

  window.Page = null;
}
