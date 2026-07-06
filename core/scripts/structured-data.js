// core/scripts/structured-data.js

export function addStructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "My Restaurant",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Johannesburg",
      addressCountry: "ZA",
    },
    servesCuisine: "Various",
  };

  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}
