import { describe, expect, it } from "vitest";
import {
  ECOSYSTEMS, METRICS, PATTERNS, SECTORS, meetsTarget, patternsForSector, phaseForProductStage, readInputs, sectorKeyFor,
} from "@/lib/patternMetrics";

const metric = (id: string) => METRICS.find((m) => m.id === id)!;

describe("Scaling Lean calculator", () => {
  it("gives every pattern a calculable priority metric in each phase", () => {
    for (const pattern of PATTERNS) {
      for (const id of [...Object.values(pattern.focus), ...pattern.metrics]) expect(metric(id), `${pattern.id}: ${id}`).toBeTruthy();
    }
    for (const e of SECTORS) for (const id of e.patterns) expect(PATTERNS.some((p) => p.id === id), id).toBe(true);
  });

  it("follows the phase and the sector of the project", () => {
    expect(["idee", "prototype", "mvp", "traction", null].map(phaseForProductStage)).toEqual(["probleme", "probleme", "produit", "echelle", null]);
    expect(["FinTech", "AgriTech", "EdTech", "Tourism Tech", "SaaS", "Autre"].map(sectorKeyFor)).toEqual(["fintech", "agri", "education", "tourism", "saas-b2b", null]);
    expect(patternsForSector("commerce")[0].id).toBe("marketplace");
    expect(patternsForSector("commerce")).toHaveLength(PATTERNS.length);
  });

  it("computes the specific metrics", () => {
    expect(metric("customers-needed").compute({ yearGoal: 300000, arpu: 100 })).toBe(250);
    expect(metric("ltv-cac").compute({ arpu: 100, lifetime: 24, margin: 75, cac: 600 })).toBe(3);
    expect(metric("transaction-margin").compute({ aov: 80, commission: 10, transactionCost: 3 })).toBe(5);
    expect(metric("liquidity").compute({ listings: 200, matched: 60 })).toBe(30);
    expect(metric("razor-value").compute({ deviceMargin: -20, refillMargin: 12, refillMonths: 18 })).toBe(196);
    expect(metric("royalties").compute({ outlets: 8, outletRevenue: 25000, royaltyRate: 6 })).toBe(12000);
  });

  it("offers community, region and country as ecosystems, each with its own calculators", () => {
    expect(ECOSYSTEMS.map((e) => e.name)).toEqual(["Communauté", "Région", "Pays"]);
    for (const e of ECOSYSTEMS) for (const id of [...Object.values(e.focus), ...e.metrics]) expect(metric(id), `${e.id}: ${id}`).toBeTruthy();
    expect(metric("community-conversion").compute({ members: 300, memberClients: 45 })).toBe(15);
    expect(metric("local-sourcing").compute({ totalPurchases: 12000, localPurchases: 7800 })).toBe(65);
    expect(metric("market-size").compute({ potential: 4000, yearSpend: 600 })).toBe(2400000);
    expect(metric("export-share").compute({ exportRevenue: 6000, totalRevenue: 30000 })).toBe(20);
  });

  it("never invents a result from missing figures or a zero divisor", () => {
    expect(readInputs(metric("churn"), { customersStart: "200" }).missing).toHaveLength(1);
    expect(readInputs(metric("mrr"), { subscribers: "1 500", arpu: "12,5" }).values).toEqual({ subscribers: 1500, arpu: 12.5 });
    expect(metric("churn").compute({ customersStart: 0, customersLost: 0 })).toBeNull();
    expect(metric("runway").compute({ cash: 1000, revenue: 500, expenses: 500 })).toBeNull();
  });

  it("compares with the learner's target in the right direction", () => {
    expect(meetsTarget(metric("conversion"), 3, 2)).toBe(true);
    expect(meetsTarget(metric("cac"), 120, 100)).toBe(false);
  });
});
