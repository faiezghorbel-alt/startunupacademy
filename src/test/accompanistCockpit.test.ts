import { describe, it, expect } from "vitest";
import { activeDeals, followedStartups, labelPassRate, staleItems, parseAccompanistRole, DEFAULT_TAB } from "@/lib/accompanistCockpit";
import { regionalCross, zoneSummary } from "@/lib/regionalEquity";

const now = new Date("2026-12-10T12:00:00Z");
const daysAgo = (n: number) => new Date(now.getTime() - n * 86_400_000).toISOString();

describe("support cockpit indicators", () => {
  it("flags a project with no activity for more than 14 days", () => {
    const items = [
      { id: "a", ownerId: "u1", lastActivity: daysAgo(15) },
      { id: "b", ownerId: "u2", lastActivity: daysAgo(14) },
      { id: "c", ownerId: "u3", lastActivity: daysAgo(2) },
      { id: "d", ownerId: "u4", lastActivity: daysAgo(-3) }, // session planned in 3 days
      { id: "e", ownerId: "u5", lastActivity: null },
    ];
    expect(staleItems(items, now).map((i) => i.id)).toEqual(["a"]);
  });

  it("counts each followed startup once", () => {
    expect(followedStartups([{ ownerId: "u1" }, { ownerId: "u1" }, { ownerId: "u2" }])).toBe(2);
  });

  it("computes the pre-label to label rate", () => {
    const r = labelPassRate([
      { startup_act_labeled: true, startup_act_verified: true },
      { startup_act_application_date: "2026-01-01" },
      { startup_act_labeled: true },
      { startup_act_labeled: false },
    ]);
    expect(r).toEqual({ preLabel: 3, labeled: 1, rate: 33 });
    expect(labelPassRate([]).rate).toBeNull();
  });

  it("keeps only open Deal Room opportunities", () => {
    const deals = ["sourcing", "due_diligence", "closed_won", "closed_lost"].map((pipeline_stage) => ({ pipeline_stage }));
    expect(activeDeals(deals)).toHaveLength(2);
  });

  it("pre-selects a role and its first tab", () => {
    expect(parseAccompanistRole("mentor")).toBe("mentor");
    expect(parseAccompanistRole("startuper")).toBeNull();
    expect(DEFAULT_TAB).toEqual({ incubator: "pipeline", mentor: "sessions", investor: "deals" });
  });
});

describe("regional cross", () => {
  const stats = regionalCross(
    { Tunis: 10, Sfax: 4, Kasserine: 3, Gafsa: 1 },
    [
      { governorate: "Tunis", verified: true },
      { governorate: "Tunis", verified: false },
      { governorate: "Kasserine", verified: true },
      { governorate: "Gafsa", verified: false },
      { governorate: null, verified: true },
    ]
  );

  it("gives projects and labelling rate per governorate", () => {
    expect(stats).toHaveLength(24);
    expect(stats.find((s) => s.name === "Tunis")).toMatchObject({ projects: 10, files: 2, labeled: 1, rate: 50 });
    expect(stats.find((s) => s.name === "Sfax")).toMatchObject({ projects: 4, files: 0, rate: null });
  });

  it("summarises Tunis, Sfax, Sousse and the interior regions", () => {
    const zones = zoneSummary(stats);
    expect(zones.map((z) => z.name)).toEqual(["Tunis", "Sfax", "Sousse", "Régions intérieures"]);
    expect(zones[3]).toMatchObject({ projects: 4, files: 2, labeled: 1, rate: 50 });
    expect(zones[2]).toMatchObject({ projects: 0, rate: null });
  });
});

import {
  accompaniedStartups, applicationsToReview, interestsByStatus, investorTodo, openPublicDeals,
  pendingRequests, raisedPercent, sessionsThisWeek,
} from "@/lib/accompanistCockpit";

describe("role views of Mission Control", () => {
  const at = new Date(2026, 11, 11, 12, 0, 0);
  const plus = (n: number) => new Date(at.getTime() + n * 86_400_000).toISOString();
  const ymd = (n: number) => {
    const d = new Date(at.getFullYear(), at.getMonth(), at.getDate() + n);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  const sessions = [
    { id: "a", startup_user_id: "s1", scheduled_at: plus(2), status: "confirmed" },
    { id: "b", startup_user_id: "s1", scheduled_at: plus(5), status: "pending" },
    { id: "c", startup_user_id: "s2", scheduled_at: plus(9), status: "pending" },
    { id: "d", startup_user_id: "s3", scheduled_at: plus(1), status: "cancelled" },
    { id: "e", startup_user_id: "s4", scheduled_at: plus(-3), status: "completed" },
  ];

  it("counts the mentor's sessions of the coming week, pending requests and startups", () => {
    expect(sessionsThisWeek(sessions, at).map((s) => s.id)).toEqual(["a", "b"]);
    expect(pendingRequests(sessions).map((s) => s.id)).toEqual(["b", "c"]);
    expect(accompaniedStartups(sessions)).toBe(3); // s3 only has a cancelled session
  });

  const deals = [
    { id: "d1", title: "A", status: "open", is_public: true, nda_required: true, deadline: ymd(10), amount_target_tnd: 200, amount_raised_tnd: 50 },
    { id: "d2", title: "B", status: "open", is_public: true, nda_required: true, deadline: ymd(20) },
    { id: "d3", title: "C", status: "open", is_public: true, nda_required: false, deadline: ymd(3) },
    { id: "d4", title: "D", status: "closed", is_public: true, nda_required: true, deadline: ymd(1) },
    { id: "d5", title: "E", status: "open", is_public: false, nda_required: true, deadline: ymd(2) },
  ];

  it("lists followed deals closing within 14 days, then followed deals whose NDA is unsigned", () => {
    const interests = [
      { deal_id: "d1", status: "interested", nda_signed_at: "2026-12-01" },
      { deal_id: "d2", status: "in_dd", nda_signed_at: null },
      { deal_id: "d5", status: "passed", nda_signed_at: null },
    ];
    const todo = investorTodo(deals, interests, at);
    expect(todo.map((x) => `${x.kind}:${x.deal.id}`)).toEqual(["deadline:d1", "nda:d2"]);
    expect(todo[0].days).toBe(10);
    expect(investorTodo(deals, [], at)).toEqual([]); // no interest expressed: nothing to handle
  });

  it("counts open public deals, interests by status and the share raised", () => {
    expect(openPublicDeals(deals).map((d) => d.id)).toEqual(["d1", "d2", "d3"]);
    expect(interestsByStatus([{ deal_id: "x", status: "interested" }, { deal_id: "y", status: "interested" }, { deal_id: "z", status: "committed" }]))
      .toEqual({ interested: 2, in_dd: 0, committed: 1, passed: 0 });
    expect(raisedPercent(deals[0])).toBe(25);
    expect(raisedPercent({ amount_target_tnd: 0, amount_raised_tnd: 10 })).toBe(0);
    expect(raisedPercent({ amount_target_tnd: 100, amount_raised_tnd: 250 })).toBe(100);
  });

  it("orders submitted applications from the oldest", () => {
    const apps = [
      { id: "new", status: "submitted", submission_date: "2026-12-05" },
      { id: "draft", status: "preparing", submission_date: null },
      { id: "old", status: "submitted", submission_date: "2026-11-01" },
      { id: "done", status: "accepted", submission_date: "2026-10-01" },
    ];
    expect(applicationsToReview(apps).map((a) => a.id)).toEqual(["old", "new"]);
  });
});

import { nextApplicationStatuses } from "@/lib/accompanistCockpit";

describe("decisions of a program owner on an application", () => {
  it("lets a submitted application go to interview, be accepted or rejected", () => {
    expect(nextApplicationStatuses("submitted")).toEqual(["interview", "accepted", "rejected"]);
  });
  it("lets an application in interview be accepted or rejected only", () => {
    expect(nextApplicationStatuses("interview")).toEqual(["accepted", "rejected"]);
  });
  it("offers nothing on drafts, favourites and decided applications", () => {
    for (const s of ["shortlist", "preparing", "accepted", "rejected", null]) expect(nextApplicationStatuses(s)).toEqual([]);
  });
});

import { approvedRoles, roleViewAccess } from "@/lib/accompanistCockpit";

describe("role views need an administrator's validation", () => {
  const roles = [
    { role_type: "startuper", status: "approved" },
    { role_type: "mentor", status: "pending" },
    { role_type: "investor", status: "rejected" },
  ];
  it("keeps mentor, investor and incubator views closed until the role is validated", () => {
    expect(roleViewAccess("mentor", roles, false)).toBe("pending");
    expect(roleViewAccess("investor", roles, false)).toBe("rejected");
    expect(roleViewAccess("incubator", roles, false)).toBe("missing");
    expect(roleViewAccess("mentor", [{ role_type: "mentor", status: "approved" }], false)).toBe("open");
  });
  it("opens every view to an administrator", () => {
    expect(roleViewAccess("incubator", [], true)).toBe("open");
  });
  it("lists only validated roles as usable", () => {
    expect(approvedRoles(roles).map((r) => r.role_type)).toEqual(["startuper"]);
  });
});
