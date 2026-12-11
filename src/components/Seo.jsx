import { useEffect } from "react";

function upsertMeta(attr, key) {
  const selector = `meta[${attr}="${key}"]`;
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  return element;
}

export default function Seo({ title, description, path, type = "website", jsonLd, noindex = false }) {
  useEffect(() => {
    document.title = title;
    const url = `${window.location.origin}${path}`;
    const set = (attr, key, content) => {
      upsertMeta(attr, key).setAttribute("content", content);
    };

    set("name", "description", description);
    set("name", "robots", noindex ? "noindex, follow" : "index, follow");
    set("property", "og:title", title);
    set("property", "og:description", description);
    set("property", "og:type", type);
    set("property", "og:url", url);
    set("property", "og:locale", "pt_BR");
    set("name", "twitter:card", "summary");
    set("name", "twitter:title", title);
    set("name", "twitter:description", description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);

    const existing = document.getElementById("ld-json");
    if (!jsonLd) {
      existing?.remove();
      return undefined;
    }
    const script = existing ?? document.createElement("script");
    script.id = "ld-json";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(jsonLd);
    if (!existing) document.head.appendChild(script);
    return undefined;
  }, [title, description, path, type, jsonLd, noindex]);

  return null;
}
