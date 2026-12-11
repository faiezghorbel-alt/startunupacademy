import { createClient } from "npm:@supabase/supabase-js@2";

export const AI_SIGN_IN_MESSAGE = "Connectez-vous pour utiliser l'assistant.";
export const AI_QUOTA_MESSAGE =
  "Vous avez atteint la limite de 30 demandes à l'assistant pour aujourd'hui. Réessayez demain.";

const json = (body: unknown, status: number, cors: Record<string, string>) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

/**
 * Gate shared by every AI function: the caller must be a signed-in user (401 otherwise)
 * and stay within the daily quota counted in the database (429 otherwise).
 * Returns the user id, or the Response to send back.
 */
export async function requireAiUser(
  req: Request,
  cors: Record<string, string>,
): Promise<{ userId: string } | Response> {
  const authHeader = req.headers.get("Authorization") ?? "";
  if (!authHeader.startsWith("Bearer ")) {
    return json({ error: AI_SIGN_IN_MESSAGE, code: "auth_required" }, 401, cors);
  }

  const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: authHeader } },
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data, error } = await supabase.auth.getClaims(authHeader.slice("Bearer ".length));
  const claims = data?.claims;
  // The publishable key is a valid JWT too: only a real signed-in user passes.
  if (error || !claims?.sub || claims.role !== "authenticated") {
    return json({ error: AI_SIGN_IN_MESSAGE, code: "auth_required" }, 401, cors);
  }

  const { data: quota, error: quotaError } = await supabase.rpc("consume_ai_quota");
  if (quotaError) {
    console.error("consume_ai_quota failed", quotaError.message);
    return json({ error: "Le quota de l'assistant n'a pas pu être vérifié. Réessayez dans un instant." }, 503, cors);
  }
  if (!quota?.allowed) {
    return json({ error: AI_QUOTA_MESSAGE, code: "quota_exceeded", limit: quota?.limit ?? 30 }, 429, cors);
  }

  return { userId: claims.sub as string };
}
