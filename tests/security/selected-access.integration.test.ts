import { describe, expect, it } from "vitest";

// Exercise the deployed Cloud policies, not a client-side copy of them.
const baseUrl = process.env.VITE_SUPABASE_URL;
const publicKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

async function anonymousRead(table: string, query = "select=id") {
  const response = await fetch(`${baseUrl}/rest/v1/${table}?${query}`, {
    headers: { apikey: publicKey },
  });
  // Either a denied table grant or an empty RLS-filtered result is secure.
  if (response.status === 401 || response.status === 403) return [];
  expect(response.ok).toBe(true);
  return response.json();
}

describe("selected Cloud read protections", () => {
  it("does not expose personal likes to anonymous visitors", async () => {
    expect(await anonymousRead("community_post_likes")).toEqual([]);
  });

  it("does not expose event attendance to anonymous visitors", async () => {
    expect(await anonymousRead("community_event_rsvps")).toEqual([]);
  });

  it("requires sign-in before reading startup KPIs", async () => {
    expect(await anonymousRead("marketplace_kpis")).toEqual([]);
  });

  it("requires sign-in before reading pitch decks", async () => {
    expect(await anonymousRead("marketplace_pitch_decks")).toEqual([]);
  });

  it("does not expose comments on unapproved startups anonymously", async () => {
    expect(await anonymousRead(
      "marketplace_comments",
      "select=id,marketplace_startups!inner(is_approved)&marketplace_startups.is_approved=eq.false",
    )).toEqual([]);
  });
});