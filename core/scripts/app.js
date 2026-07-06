// app.js

import { loadLayout, bindNav } from "./global.js";
import { initTheme } from "./theme.js";
import { initRouter } from "./router.js";

let initialized = false;

async function init() {
  if (initialized) return;
  initialized = true;

  try {
    // 1. Load layout first
    await loadLayout();

    // 2. Bind navigation
    bindNav();

    // 3. Initialize theme
    initTheme();

    // 4. Start router
    initRouter();
  } catch (error) {
    console.error("Application initialization failed:", error);

    renderFatalError(error);
  }
}

function renderFatalError(error) {
  const root = document.getElementById("app") || document.body;

  // Clear safely
  root.textContent = "";

  const container = document.createElement("div");
  container.style.padding = "2rem";
  container.style.fontFamily = "system-ui, sans-serif";
  container.style.textAlign = "center";

  const title = document.createElement("h1");
  title.textContent = "Something went wrong";

  const message = document.createElement("p");
  message.textContent =
    "The application failed to start. Please refresh the page.";

  const details = document.createElement("small");
  details.textContent = error?.message || "Unknown error";

  container.append(title, message, details);
  root.appendChild(container);
}

// Auto-start on module load
init();
