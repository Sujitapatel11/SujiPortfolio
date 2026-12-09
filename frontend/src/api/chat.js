/**
 * FastAPI Ask Suji client.
 * Uses the same-origin production proxy and bounds requests so the composer
 * never remains disabled indefinitely when the backend is cold or unavailable.
 */
import { apiUrl } from "./config";

const CHAT_TIMEOUT_MS = 45000;

export async function sendChatMessage(message, conversationId = null) {
  const normalizedMessage = String(message || "").trim();
  if (!normalizedMessage) {
    throw new Error("Type a question before sending.");
  }

  const payload = { message: normalizedMessage };
  if (conversationId) payload.conversation_id = conversationId;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), CHAT_TIMEOUT_MS);

  try {
    const response = await fetch(apiUrl("/api/chat"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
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
      throw new Error("Ask Suji took too long to respond. The backend may be waking up; please retry.");
    }
    if (error instanceof TypeError) {
      throw new Error("Could not reach Ask Suji. Check the connection and try again.");
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}
