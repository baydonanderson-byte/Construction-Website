// core/scripts/core.js

window.Global = (function () {
  let initialized = false;

  // ==========================
  // 1. NAV SYSTEM (Mobile Toggle)
  // ==========================
  function bindNav() {
    const nav = document.querySelector("nav");
    if (!nav) return;

    // Prevent duplicate button
    if (nav.querySelector(".menu-toggle")) return;

    const btn = document.createElement("button");
    btn.textContent = "Menu";
    btn.className = "menu-toggle";

    btn.addEventListener("click", () => {
      nav.classList.toggle("open");
    });

    nav.prepend(btn);
  }

  // ==========================
  // 2. POPUP SYSTEM
  // ==========================
  function bindPopup() {
    const popup = document.getElementById("popup");
    const closeBtn = document.getElementById("popupClose");

    if (!popup || !closeBtn) return;

    closeBtn.addEventListener("click", () => {
      popup.classList.remove("active");
    });

    // Optional: click outside to close
    popup.addEventListener("click", (e) => {
      if (e.target === popup) {
        popup.classList.remove("active");
      }
    });
  }

  // ==========================
  // 3. INIT (SAFE + LIGHTWEIGHT)
  // ==========================
  function init() {
    if (initialized) return;
    initialized = true;

    bindNav();
    bindPopup();

    console.log("Core initialized ✅");
  }

  // ==========================
  // EXPORT SAFE API
  // ==========================
  return Object.freeze({
    init,
    bindNav,
    bindPopup,
  });
})();
