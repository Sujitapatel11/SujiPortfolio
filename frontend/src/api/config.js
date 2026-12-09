/** Shared API URL helper for contact actions.
 * Production uses same-origin /api routes (proxied by Vercel to the existing Render service).
 */
const configuredApiOrigin = (import.meta.env.VITE_API_URL || "").trim().replace(/\/$/, "");
export const API_ORIGIN = import.meta.env.PROD ? "" : (configuredApiOrigin || "http://localhost:8000");

export function apiUrl(path) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${API_ORIGIN}${normalizedPath}`;
}
