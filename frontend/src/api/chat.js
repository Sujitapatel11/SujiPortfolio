/**
 * FastAPI Ask Suji client.
 * Production calls use Vercel's same-origin /api proxy to the existing Render API.
 * Every request has a timeout so the composer cannot remain locked forever.
 */
import { apiUrl } from "./config";

const CHAT_TIMEOUT_MS = 45000;

export async function sendChatMessage(message, conversationId = null) {
  const normalizedMessage = String(message ?? "").trim();
  if (!normalizedMessage) throw new Error("Type a question before sending.");

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), CHAT_TIMEOUT_MS);
  const payload = { message: normalizedMessage };
  if (conversationId) payload.conversation_id = conversationId;

  try {
    const response = await fetch(apiUrl("/api/chat"), {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.detail || `Ask Suji request failed (HTTP ${response.status}).`);
    }
    if (typeof data.reply !== "string" || !data.reply.trim()) {
      throw new Error("Ask Suji returned an empty response. Please try again.");
    }
    return data;
  } catch (error) {
    if (error?.name === "AbortError") {
      throw new Error("Ask Suji took too long to respond. Please retry in a moment.");
    }
    if (error instanceof TypeError) {
      throw new Error("Could not reach Ask Suji. Check your connection and try again.");
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}
