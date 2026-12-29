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

  it("does not expose startup votes to anonymous visitors", async () => {
    expect(await anonymousRead("marketplace_votes")).toEqual([]);
  });

  it("does not expose comment votes to anonymous visitors", async () => {
    expect(await anonymousRead("marketplace_comment_votes")).toEqual([]);
  });

  it("requires sign-in before reading mentor availability", async () => {
    expect(await anonymousRead("mentor_availability")).toEqual([]);
  });

  it("does not expose mentor reviews to anonymous visitors", async () => {
    expect(await anonymousRead("mentor_reviews")).toEqual([]);
  });

  it("does not expose stored quizzes and their answers to anonymous visitors", async () => {
    expect(await anonymousRead("formation_quizzes")).toEqual([]);
  });

  it("does not expose legal compliance records to anonymous visitors", async () => {
    expect(await anonymousRead("startup_legal_compliance")).toEqual([]);
  });

  it("does not expose forum threads to anonymous visitors", async () => {
    expect(await anonymousRead("forum_threads")).toEqual([]);
  });

  it("requires sign-in before reading marketplace forum posts", async () => {
    expect(await anonymousRead("marketplace_forum_posts")).toEqual([]);
  });

  it("requires sign-in before reading marketplace forum replies", async () => {
    expect(await anonymousRead("marketplace_forum_replies")).toEqual([]);
  });

  it.each(["forum_posts", "forum_chat_messages", "community_posts", "community_post_comments"])(
    "requires sign-in before reading %s", async (table) => {
      expect(await anonymousRead(table)).toEqual([]);
    },
  );

  it.each([
    ["get_safe_forum_threads", {}],
    ["get_latest_quiz_id", { p_formation_id: "00000000-0000-0000-0000-000000000000" }],
    ["get_startup_legal_status", { _user_id: "00000000-0000-0000-0000-000000000000" }],
    ["get_comment_vote_counts", { _comment_ids: [] }],
    ["is_community_member", {}],
  ])("refuses anonymous calls to %s", async (fn, body) => {
    const response = await fetch(`${baseUrl}/rest/v1/rpc/${fn}`, {
      method: "POST",
      headers: { apikey: publicKey, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    expect([401, 403, 404]).toContain(response.status);
  });
});