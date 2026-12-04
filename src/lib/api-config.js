export const DEFAULT_API_ORIGIN = "https://newspaper.167.86.79.144.sslip.io";

// The deployed app and the Vite dev proxy serve the API on the site's origin.
const configuredOrigin = import.meta.env?.VITE_NEWS_API_BASE_URL?.trim();
export const API_BASE = (
  configuredOrigin || (typeof window === "undefined" ? DEFAULT_API_ORIGIN : "")
).replace(/\/+$/, "");

export const TENANT_SLUG = import.meta.env?.VITE_NEWS_TENANT_SLUG?.trim() || "tpb";
