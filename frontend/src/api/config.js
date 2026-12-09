/**
 * Production uses same-origin /api routes, proxied by Vercel to the existing Render service.
 * Local development may use VITE_API_URL or localhost:8000.
 */
const configuredOrigin = (import.meta.env.VITE_API_URL || "").trim().replace(/\/$/, "");

if (configuredOrigin) {
  let parsedOrigin;
  try {
    parsedOrigin = new URL(configuredOrigin);
  } catch {
    throw new Error("VITE_API_URL must be a valid absolute URL.");
  }
  if (parsedOrigin.origin !== configuredOrigin || (import.meta.env.PROD && parsedOrigin.protocol !== "https:")) {
    throw new Error("VITE_API_URL must be an origin only and use HTTPS in production.");
  }
}

export const API_ORIGIN = import.meta.env.PROD ? "" : (configuredOrigin || "http://localhost:8000");

export function apiUrl(path) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${API_ORIGIN}${normalizedPath}`;
}
