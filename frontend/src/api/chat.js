/**
 * Public Ask Suji chat client.
 * Uses the same-origin API proxy in production and FastAPI locally.
 */
import { apiUrl } from "./config";

export async function sendChatMessage(message, conversationId = null) {
  const normalizedMessage = String(message || "").trim();
  if (!normalizedMessage) throw new Error("Type a message before sending.");

  const payload = { message: normalizedMessage };
  if (conversationId) payload.conversation_id = conversationId;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 30000);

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
    if (error.name === "AbortError") {
      throw new Error("Ask Suji took too long to respond. Please try again.");
    }
    if (error instanceof TypeError) {
      throw new Error("The portfolio API could not be reached. Please try again in a moment.");
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}
