// global.js

/**
 * Load shared layout content (header + footer)
 */
export async function loadLayout() {
  const headerEl = document.getElementById("site-header");
  const footerEl = document.getElementById("site-footer");

  if (!headerEl || !footerEl) {
    throw new Error(
      "Missing required layout containers: #site-header or #site-footer"
    );
  }

  try {
    const [headerResponse, footerResponse] = await Promise.all([
      fetch("/core/layout/header.html"),
      fetch("/core/layout/footer.html"),
    ]);

    if (!headerResponse.ok || !footerResponse.ok) {
      throw new Error("Failed to fetch layout files");
    }

    const [headerHtml, footerHtml] = await Promise.all([
      headerResponse.text(),
      footerResponse.text(),
    ]);

    headerEl.innerHTML = headerHtml;
    footerEl.innerHTML = footerHtml;
  } catch (error) {
    console.error("Layout loading failed:", error);

    // Safe fallback (XSS-safe)
    headerEl.textContent = "Header unavailable.";
    footerEl.textContent = "Footer unavailable.";
  }
}

/**
 * Bind navigation interactions
 */
export function bindNav() {
  const nav = document.querySelector(".nav-links")?.closest(".nav-container") || document.querySelector("header");

  if (!nav) return;

  const links = nav.querySelectorAll("a[data-link]");

  links.forEach((link) => {
    const href = link.getAttribute("href");
    if (!href) return;

    const isActive = href === location.pathname || (href === "/" && location.pathname === "/");
    link.classList.toggle("active", isActive);
  });
}

/**
 * Highlight active navigation link
 * Private helper (not exported)
 */
function highlightActiveLink(nav) {
  const currentPath = location.pathname;

  const links = nav.querySelectorAll("a");

  links.forEach((link) => {
    const href = link.getAttribute("href");

    const isActive =
      href === currentPath || (href === "/" && currentPath === "/");

    link.classList.toggle("active", isActive);
  });
}
