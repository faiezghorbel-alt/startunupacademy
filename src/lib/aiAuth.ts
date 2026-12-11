import { supabase } from "@/integrations/supabase/client";

/** Shown wherever a signed-out visitor tries to use an AI assistant. */
export const AI_SIGN_IN_MESSAGE = "Connectez-vous pour utiliser l'assistant";
export const AI_GENERIC_ERROR = "Le service IA n'a pas répondu. Réessayez dans un instant.";

const jsonResponse = (status: number, error: string) =>
  new Response(JSON.stringify({ error, code: status === 401 ? "auth_required" : undefined }), {
    status,
    headers: { "Content-Type": "application/json" },
  });

/**
 * fetch() for the AI functions: sends the signed-in user's session token (the functions refuse anonymous calls).
 * A signed-out visitor gets a 401 carrying AI_SIGN_IN_MESSAGE without any network call.
 */
export async function aiFetch(url: string, init: RequestInit = {}): Promise<Response> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) return jsonResponse(401, AI_SIGN_IN_MESSAGE);

  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${token}`);
  headers.set("apikey", import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);
  return fetch(url, { ...init, headers });
}

/** Message sent by an AI function with an error status (401 sign-in, 429 quota…), or the fallback. */
export async function aiErrorMessage(resp: Response, fallback: string = AI_GENERIC_ERROR): Promise<string> {
  const body = await resp.clone().json().catch(() => null);
  return (body && typeof body.error === "string" && body.error) || fallback;
}

type InvokeOptions = Parameters<typeof supabase.functions.invoke>[1];

/**
 * supabase.functions.invoke() for the AI functions, with a readable error:
 * the function's own message (sign-in required, daily quota reached) replaces the generic one.
 */
export async function invokeAi<T = any>(name: string, options?: InvokeOptions): Promise<{ data: T | null; error: Error | null }> {
  const { data: sessionData } = await supabase.auth.getSession();
  if (!sessionData.session) return { data: null, error: new Error(AI_SIGN_IN_MESSAGE) };

  const { data, error } = await supabase.functions.invoke<T>(name, options);
  if (!error) return { data, error: null };
  const context = (error as { context?: unknown }).context;
  if (context instanceof Response) return { data: null, error: new Error(await aiErrorMessage(context, error.message)) };
  return { data: null, error };
}
