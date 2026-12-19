import { describe, it, expect } from "vitest";
import {
  dealRoomReadiness,
  experimentProgress,
  journeyStats,
  nextBestAction,
  startupActEligibility,
  type NextActionInput,
} from "@/lib/founderWorkspace";

const allLegal = { rne_registered: true, patente_obtained: true, bank_account_pro: true, startup_act_labeled: true, cnss_declared: true };
const allDocs = ["financials", "legal", "pitch", "team", "traction"].map((category) => ({ category }));

const complete: NextActionInput = {
  project: { id: "p1", source: "mvp", bmValidated: true },
  hasMvpSpace: true,
  experiments: experimentProgress([{ status: "passed" }, { status: "failed" }]),
  legal: startupActEligibility(allLegal),
  dealRoom: dealRoomReadiness(allDocs),
  matchedPrograms: 2,
  applications: 1,
};

describe("founder cockpit indicators", () => {
  it("counts validated Startup Act criteria over the total", () => {
    const r = startupActEligibility({ rne_registered: true, patente_obtained: true });
    expect([r.done, r.total]).toEqual([2, 5]);
    expect(r.missing[0]).toBe("Compte bancaire professionnel");
    expect(startupActEligibility(null).done).toBe(0);
  });

  it("counts an experiment as completed once it passed or failed", () => {
    const r = experimentProgress([{ status: "passed" }, { status: "failed" }, { status: "in_progress" }, { status: "not_started" }]);
    expect([r.done, r.total, r.passed]).toEqual([2, 4, 1]);
  });

  it("counts Deal Room sections holding at least one document", () => {
    const r = dealRoomReadiness([{ category: "pitch" }, { category: "pitch" }, { category: "legal" }]);
    expect([r.done, r.total]).toEqual([2, 5]);
    expect(r.missing).toEqual(["Financials", "Team", "Traction"]);
  });

  it("derives maturity and the current stage from completed journey tasks", () => {
    expect(journeyStats(new Set()).maturity).toBe(0);
    const s = journeyStats(new Set(["1:problem-statement", "1:interviews-10", "1:competitor-map", "1:value-prop"]));
    expect(s.stageProgress(1)).toBe(100);
    expect(s.currentStageId).toBe(2);
    expect(s.stageUnlocked(2)).toBe(true);
    expect(s.stageUnlocked(3)).toBe(false);
    expect(s.maturity).toBeGreaterThan(0);
  });
});

describe("next best action", () => {
  const ids = (patch: Partial<NextActionInput>) => nextBestAction({ ...complete, ...patch }).id;

  it("follows the missing steps in order", () => {
    expect(ids({ project: null })).toBe("create-project");
    expect(ids({ project: { id: "p1", source: "mvp", bmValidated: false } })).toBe("validate-model");
    expect(ids({ hasMvpSpace: false })).toBe("open-mvp-space");
    expect(ids({ experiments: experimentProgress([]) })).toBe("launch-tests");
    expect(ids({ experiments: experimentProgress([{ status: "passed" }, { status: "in_progress" }]) })).toBe("finish-tests");
    expect(ids({ legal: startupActEligibility({ rne_registered: true }) })).toBe("legal");
    expect(ids({ dealRoom: dealRoomReadiness([]) })).toBe("deal-room");
    expect(ids({ applications: 0 })).toBe("apply");
    expect(ids({})).toBe("follow-up");
  });

  it("puts the earliest missing step first when several are missing", () => {
    expect(ids({ experiments: experimentProgress([]), legal: startupActEligibility(null), dealRoom: dealRoomReadiness([]) })).toBe("launch-tests");
  });

  it("sends an incubation project back to its own pages", () => {
    const a = nextBestAction({ ...complete, project: { id: "abc", source: "incubation", bmValidated: false } });
    expect(a.to).toBe("/pole-strategique/abc");
    const b = nextBestAction({ ...complete, project: { id: "abc", source: "incubation", bmValidated: true }, hasMvpSpace: false });
    expect(b.to).toBe("/strategic-console/abc");
  });
});

import { projectDeliverables, projectSummary, teamCoverage } from "@/lib/founderWorkspace";

describe("project deliverables", () => {
  const noLegal = startupActEligibility(null);
  it("sequences Lean Canvas, Startup Act then Pitch and averages their real completion", () => {
    const start = projectDeliverables({ project: { id: "p1", source: "mvp", bmValidated: false }, legal: noLegal, pitchDocuments: 0 });
    expect(start.items.map((d) => d.state)).toEqual(["current", "upcoming", "upcoming"]);
    expect(start.progress).toBe(0);

    const mid = projectDeliverables({
      project: { id: "p1", source: "mvp", bmValidated: true },
      legal: startupActEligibility({ rne_registered: true, patente_obtained: true }), // 2 of 5
      pitchDocuments: 0,
    });
    expect(mid.items.map((d) => d.state)).toEqual(["done", "current", "upcoming"]);
    expect(mid.progress).toBe(47); // (1 + 0.4 + 0) / 3

    const done = projectDeliverables({ project: { id: "p1", source: "mvp", bmValidated: true }, legal: startupActEligibility(allLegal), pitchDocuments: 2 });
    expect(done.items.every((d) => d.state === "done")).toBe(true);
    expect(done.progress).toBe(100);
  });

  it("counts nothing without a project", () => {
    expect(projectDeliverables({ project: null, legal: noLegal, pitchDocuments: 0 }).progress).toBe(0);
  });

  it("reports which key roles the team covers", () => {
    const r = teamCoverage([{ role: "CEO" }, { role: "Developer" }, { role: "cto" }]);
    expect([r.done, r.total]).toEqual([2, 3]);
    expect(r.missing).toEqual(["CMO"]);
  });

  it("exports only saved values in the summary", () => {
    const deliverables = projectDeliverables({ project: { id: "p1", source: "mvp", bmValidated: true }, legal: noLegal, pitchDocuments: 0 });
    const sections = projectSummary({
      project: { name: "AgriTN", sector: "AgriTech", stage: "Seed" }, maturity: 20, deliverables,
      legal: noLegal, experiments: experimentProgress([]), dealRoom: dealRoomReadiness([]), applications: 0,
      team: [], nextAction: { title: "Compléter : Immatriculation au RNE" },
    });
    expect(sections[0].rows[0]).toEqual(["Nom", "AgriTN"]);
    expect(sections[1].title).toBe("Livrables — 33 %");
    expect(sections[3].rows).toEqual([["Équipe", "Aucun membre enregistré"]]);
  });
});
