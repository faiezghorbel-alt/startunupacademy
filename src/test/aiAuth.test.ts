import { describe, it, expect, vi, beforeEach } from "vitest";

const getSession = vi.fn();
const invoke = vi.fn();
vi.mock("@/integrations/supabase/client", () => ({
  supabase: { auth: { getSession: () => getSession() }, functions: { invoke: (...a: unknown[]) => invoke(...a) } },
}));

import { AI_SIGN_IN_MESSAGE, aiErrorMessage, aiFetch, invokeAi } from "@/lib/aiAuth";

const QUOTA = "Vous avez atteint la limite de 30 demandes à l'assistant pour aujourd'hui. Réessayez demain.";

describe("AI assistant calls", () => {
  beforeEach(() => {
    getSession.mockReset();
    invoke.mockReset();
    vi.restoreAllMocks();
  });

  it("refuses a signed-out visitor with the sign-in message, without calling the server", async () => {
    getSession.mockResolvedValue({ data: { session: null } });
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const resp = await aiFetch("https://x/functions/v1/formation-chatbot", { method: "POST" });
    expect(resp.status).toBe(401);
    expect(await aiErrorMessage(resp)).toBe("Connectez-vous pour utiliser l'assistant");
    expect(fetchSpy).not.toHaveBeenCalled();
    expect((await invokeAi("generate-quiz")).error?.message).toBe(AI_SIGN_IN_MESSAGE);
    expect(invoke).not.toHaveBeenCalled();
  });

  it("sends the session token, never the public key, as the caller's identity", async () => {
    getSession.mockResolvedValue({ data: { session: { access_token: "user-jwt" } } });
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("{}", { status: 200 }));
    await aiFetch("https://x/functions/v1/mvp-chatbot", { method: "POST", headers: { Authorization: "Bearer public-key" } });
    const headers = new Headers((fetchSpy.mock.calls[0][1] as RequestInit).headers);
    expect(headers.get("Authorization")).toBe("Bearer user-jwt");
  });

  it("shows the server's quota message when the daily limit is reached (429)", async () => {
    getSession.mockResolvedValue({ data: { session: { access_token: "user-jwt" } } });
    const refused = () => new Response(JSON.stringify({ error: QUOTA, code: "quota_exceeded" }), { status: 429 });
    expect(await aiErrorMessage(refused())).toBe(QUOTA);
    invoke.mockResolvedValue({ data: null, error: Object.assign(new Error("non-2xx"), { context: refused() }) });
    expect((await invokeAi("generate-quiz")).error?.message).toBe(QUOTA);
  });
});
