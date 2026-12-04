import { useEffect } from "react";

const siteUrl = import.meta.env.VITE_SITE_URL || "https://thepoliticalbrief.com";

export default function PageMetadata({ title, description, path, image, type = "website", robots }) {
  useEffect(() => {
    const previousTitle = document.title;
    if (title) document.title = title;

    const url = path && new URL(path, siteUrl).href;
    const imageUrl = image && new URL(image, siteUrl).href;
    const fields = [
      ["name", "description", description],
      ["name", "robots", robots],
      ["property", "og:title", title],
      ["property", "og:description", description],
      ["property", "og:type", type],
      ["property", "og:url", url],
      ["property", "og:image", imageUrl],
      ["name", "twitter:title", title],
      ["name", "twitter:description", description],
      ["name", "twitter:image", imageUrl],
      ["rel", "canonical", url],
    ];

    const restore = fields.flatMap(([attribute, key, value]) => {
      if (!value) return [];
      const tag = attribute === "rel" ? "link" : "meta";
      const valueAttribute = tag === "link" ? "href" : "content";
      const existing = document.head.querySelector(`${tag}[${attribute}="${key}"]`);
      if (existing) {
        const previous = existing.getAttribute(valueAttribute);
        existing.setAttribute(valueAttribute, value);
        return [() => existing.setAttribute(valueAttribute, previous)];
      }
      const element = document.createElement(tag);
      element.setAttribute(attribute, key);
      element.setAttribute(valueAttribute, value);
      document.head.append(element);
      return [() => element.remove()];
    });

    return () => {
      document.title = previousTitle;
      restore.forEach((reset) => reset());
    };
  }, [title, description, path, image, type, robots]);

  return null;
}
