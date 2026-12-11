import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { JOURNEY_NAV, allNavPaths, journeyStageForFounder, recommendedTools } from "@/components/navigation/navConfig";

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

  it("only links to routes that exist and keeps every static page reachable", () => {
    const app = readFileSync(resolve(__dirname, "../App.tsx"), "utf8");
    const routes = [...app.matchAll(/<Route path="([^"]+)"/g)].map((m) => m[1]);
    const linked = new Set(allNavPaths());
    for (const path of linked) expect(routes, path).toContain(path);

    // Pages reached another way: home, sign-in flows, admin, legal footer links, legacy redirects and aliases.
    const elsewhere = ["/", "*", "/auth", "/reset-password", "/admin", "/admin/auth", "/mvp-validator", "/project-context-hub", "/contexte-projet", "/incubation-dashboard", "/mentor-dashboard", "/coach-dashboard", "/lean-canvas-lab", "/partenaires", "/pole-strategique/new", "/a-propos"];
    const orphaned = routes.filter((r) => !r.includes(":") && !linked.has(r) && !elsewhere.includes(r));
    expect(orphaned).toEqual([]);
  });
});
