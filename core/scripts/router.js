// router.js

import { updateSEO } from "./seo.js";
import { destroyPage, initPage } from "./lifecycle.js";

const routes = {
  "/": {
    html: "/pages/home/home.html",
    css: "/pages/home/home.css",
    js: "/pages/home/home.js",
    seo: {
      title: "Home",
      description: "Welcome to our website",
    },
  },
  "/about": {
    html: "/pages/about/about.html",
    css: "/pages/about/about.css",
    js: "/pages/about/about.js",
  },
  "/services": {
    html: "/pages/services/services.html",
    css: "/pages/services/services.css",
    js: "/pages/services/services.js",
  },
  "/services/seo": {
    html: "/pages/services/seo.html",
    css: "/pages/services/services.css",
    js: "/pages/services/services.js",
  },
  "/services/ecommerce": {
    html: "/pages/services/ecommerce.html",
    css: "/pages/services/services.css",
    js: "/pages/services/services.js",
  },
  "/gallery": {
    html: "/pages/gallery/gallery.html",
    css: "/pages/gallery/gallery.css",
    js: "/pages/gallery/gallery.js",
  },
  "/contact": {
    html: "/pages/contact/contact.html",
    css: "/pages/contact/contact.css",
    js: "/pages/contact/contact.js",
  },
  "/signin": {
    html: "/pages/signin/signin.html",
    css: "/pages/signin/signin.css",
    js: "/pages/signin/signin.js",
  },
  "/service-contact": {
    html: "/pages/services/service-contact/service-contact.html",
    css: "/pages/services/services.css",
    js: "/pages/services/services.js",
  },
  "/privacy-policy": {
    html: "/pages/Privacy Policy/Privacy Policy.html",
    css: "/pages/home/home.css",
  },
  "/terms": {
    html: "/pages/T&C/terms&conditions.html",
    css: "/pages/home/home.css",
  },
};

const routeAliases = {
  "/pages/home/home.html": "/",
  "/pages/about/about.html": "/about",
  "/pages/services/services.html": "/services",
  "/pages/services/seo.html": "/services/seo",
  "/pages/services/ecommerce.html": "/services/ecommerce",
  "/pages/gallery/gallery.html": "/gallery",
  "/pages/contact/contact.html": "/contact",
  "/pages/signin/signin.html": "/signin",
  "/pages/services/service-contact/service-contact.html": "/service-contact",
  "/pages/Privacy Policy/Privacy Policy.html": "/privacy-policy",
  "/pages/T&C/terms&conditions.html": "/terms",
};

let appContainer = null;
let currentScript = null;
let initialized = false;

export function initRouter() {
  if (initialized) return;
  initialized = true;

  appContainer = document.getElementById("app");

  if (!appContainer) {
    throw new Error("Missing required #app container");
  }

  loadPage(normalizePath(location.pathname));
  document.addEventListener("click", handleLinkClick);
  window.addEventListener("popstate", () => {
    loadPage(normalizePath(location.pathname));
  });
}

function handleLinkClick(event) {
  const link = event.target.closest("a");

  if (!link) return;

  const href = link.getAttribute("href");

  if (!href || !href.startsWith("/")) return;

  if (
    link.target === "_blank" ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  event.preventDefault();

  const normalizedPath = normalizePath(href);

  if (normalizedPath === normalizePath(location.pathname)) {
    return;
  }

  history.pushState({}, "", normalizedPath);
  loadPage(normalizedPath);
}

async function loadPage(path) {
  const resolvedPath = resolveRoutePath(path);
  const route = routes[resolvedPath];

  try {
    destroyPage();

    if (!route) {
      render404(resolvedPath);
      return;
    }

    appContainer.textContent = "Loading...";

    const response = await fetch(route.html);

    if (!response.ok) {
      throw new Error("Failed to fetch page");
    }

    const html = await response.text();
    appContainer.innerHTML = html;

    await loadCSS(route.css || "/pages/home/home.css");

    window.Page = null;

    if (currentScript) {
      currentScript.remove();
      currentScript = null;
    }

    if (route.js) {
      await loadScript(route.js);
    }

    if (window.Page) {
      initPage(window.Page);
    }

    if (route.seo) {
      updateSEO(route.seo);
    }
  } catch (error) {
    console.error("Route loading failed:", error);
    appContainer.textContent = "Something went wrong while loading the page.";
  }
}

function loadCSS(href) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`link[data-route-css="${href}"]`);

    if (existing) {
      resolve();
      return;
    }

    document.querySelectorAll("link[data-route-css]").forEach((link) => link.remove());

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.dataset.routeCss = href;

    link.onload = () => resolve();
    link.onerror = () => reject(new Error(`Failed to load CSS: ${href}`));

    document.head.appendChild(link);
  });
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");

    script.src = src;
    script.type = "module";

    script.onload = () => {
      currentScript = script;
      resolve();
    };

    script.onerror = () => reject(new Error("Failed to load page script"));

    document.body.appendChild(script);
  });
}

function render404(path) {
  appContainer.textContent = "";

  const container = document.createElement("div");

  const title = document.createElement("h1");
  title.textContent = "404 - Page Not Found";

  const message = document.createElement("p");
  message.textContent = "No route exists for:";

  const pathText = document.createElement("code");
  pathText.textContent = path;

  container.append(title, message, pathText);
  appContainer.appendChild(container);
}

function resolveRoutePath(path) {
  const normalized = normalizePath(path);
  return routeAliases[normalized] || normalized;
}

function normalizePath(path) {
  if (!path || path === "/") return "/";

  const cleanPath = path.split("?")[0].split("#")[0];
  return cleanPath.replace(/\/+$/, "") || "/";
}
