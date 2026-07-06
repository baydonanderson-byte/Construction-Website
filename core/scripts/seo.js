// seo.js

const SITE_NAME = "Spider Web";
const DEFAULT_DESCRIPTION = "Professional web development services.";

/**
 * Update page SEO metadata
 */
export function updateSEO({ title, description } = {}) {
  // Safe defaults
  const safeTitle =
    typeof title === "string" && title.trim() ? title.trim() : "Home";

  const safeDescription =
    typeof description === "string" && description.trim()
      ? description.trim()
      : DEFAULT_DESCRIPTION;

  // Title with site suffix
  document.title =
    safeTitle === SITE_NAME ? SITE_NAME : `${safeTitle} | ${SITE_NAME}`;

  // Find or create description meta tag
  let metaDescription = document.querySelector('meta[name="description"]');

  if (!metaDescription) {
    metaDescription = document.createElement("meta");

    metaDescription.setAttribute("name", "description");

    document.head.appendChild(metaDescription);
  }

  metaDescription.setAttribute("content", safeDescription);
}
