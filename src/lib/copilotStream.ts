import { parseSse, type CopilotRequest } from "@/lib/aiCopilot";
import { aiErrorMessage, aiFetch } from "@/lib/aiAuth";

const BASE = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1`;

/** Sends a copilot request and reports the answer piece by piece. Throws with a readable message on failure. */
export async function runCopilotRequest(request: CopilotRequest, onDelta: (text: string) => void, signal?: AbortSignal): Promise<void> {
  const resp = await aiFetch(`${BASE}/${request.fn}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request.body),
    signal,
  });

  if (!resp.ok) {
    throw new Error(await aiErrorMessage(resp));
  }

  if (!request.stream) {
    const data = await resp.json();
    onDelta(data.analysis || "Aucune analyse générée.");
    return;
  }
  if (!resp.body) throw new Error("Réponse vide du service IA.");

  const reader = resp.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const parsed = parseSse(buffer);
    parsed.deltas.forEach(onDelta);
    buffer = parsed.rest;
    if (parsed.done) break;
  }
  parseSse(buffer + "\n").deltas.forEach(onDelta);
}
