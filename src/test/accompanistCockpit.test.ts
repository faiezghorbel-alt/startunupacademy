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
