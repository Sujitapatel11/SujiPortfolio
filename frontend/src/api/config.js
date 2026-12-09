/**
 * One API URL policy for local development and production.
 * Production uses same-origin /api routes so Vercel can proxy them to Render,
 * avoiding stale or missing VITE_API_URL values and browser CORS drift.
 */
const configuredOrigin = (import.meta.env.VITE_API_URL || "").trim().replace(/\\/$/, "");

if (configuredOrigin) {
  let parsedOrigin;
  try {
    parsedOrigin = new URL(configuredOrigin);
  } catch {
    throw new Error("VITE_API_URL must be a valid absolute URL.");
  }
  if (parsedOrigin.origin !== configuredOrigin || parsedOrigin.protocol !== "https:" && import.meta.env.PROD) {
    throw new Error("VITE_API_URL must be an origin only and use HTTPS in production.");
  }
}

// The production host is intentionally same-origin and is routed by frontend/vercel.json.
export const API_ORIGIN = import.meta.env.PROD ? "" : (configuredOrigin || "http://localhost:8000");

export function apiUrl(path) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${API_ORIGIN}${normalizedPath}`;
}
