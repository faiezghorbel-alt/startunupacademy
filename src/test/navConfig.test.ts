import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { ACADEMY_NAV, JOURNEY_NAV, allNavPaths, journeyStageForFounder, recommendedTools } from "@/components/navigation/navConfig";

describe("main navigation", () => {
  it("groups tools into the 4 founder stages", () => {
    expect(JOURNEY_NAV.map((s) => s.title)).toEqual([
      "Idéation & Équipe",
      "Modèle & Validation",
      "Structuration & Startup Act",
      "Croissance & Levée",
    ]);
  });

  it("recommends the journey stage matching the founder's stage", () => {
    expect(journeyStageForFounder("student")).toBe(1);
    expect(journeyStageForFounder("pre-seed")).toBe(2);
    expect(journeyStageForFounder("seed")).toBe(3);
    expect(journeyStageForFounder("serie-a")).toBe(4);
    expect(journeyStageForFounder("")).toBeNull();
    expect(recommendedTools("seed")[0].to).toBe("/formation/startup-montage");
  });

  it("marks every Académie content as A (course), P (path) or O (tool)", () => {
    const items = [...JOURNEY_NAV.flatMap((s) => s.items), ...ACADEMY_NAV];
    for (const item of items) expect(["A", "P", "O"], item.title).toContain(item.kind);
    const kindOf = (to: string) => items.find((i) => i.to === to)?.kind;
    expect(kindOf("/formation/design-thinking")).toBe("A");
    expect(kindOf("/formation/effectuation")).toBe("A");
    expect(kindOf("/roadmap")).toBe("P");
    expect(kindOf("/communaute/lean-canvas-lab")).toBe("O");
  });

  it("only links to routes that exist and keeps every static page reachable", () => {
    const app = readFileSync(resolve(__dirname, "../App.tsx"), "utf8");
    const routes = [...app.matchAll(/<Route path="([^"]+)"/g)].map((m) => m[1]);
    const linked = new Set(allNavPaths());
    for (const path of linked) expect(routes, path).toContain(path);

    // Pages reached another way: home, sign-in flows, admin, legal footer links, legacy redirects and aliases.
    const elsewhere = ["/", "*", "/auth", "/reset-password", "/admin", "/admin/auth", "/mvp-validator", "/project-context-hub", "/contexte-projet", "/incubation-dashboard", "/mentor-dashboard", "/coach-dashboard", "/lean-canvas-lab", "/fondements/effectuation", "/partenaires", "/pole-strategique/new", "/a-propos"];
    const orphaned = routes.filter((r) => !r.includes(":") && !linked.has(r) && !elsewhere.includes(r));
    expect(orphaned).toEqual([]);
  });
});
