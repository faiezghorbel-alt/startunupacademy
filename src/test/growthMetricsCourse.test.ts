import { describe, expect, it } from "vitest";
import { growthMetricsCourse as course } from "@/data/courses/growthMetrics";
import { gradeAssessment } from "@/lib/course";
import { EXAMPLE, METRICS, calcKey, computeFromAnswers, type MetricId } from "@/lib/growthMetrics";
import { CAP_TABLE_EXAMPLE, DATA_ROOM, capTableCsv, toCsv } from "@/lib/dataRoom";

const example = (id: MetricId) => METRICS[id].compute(EXAMPLE);

describe("Métriques & Croissance formulas", () => {
  it("gives the figures told in the LogiTunis story", () => {
    expect(example("problemRate")).toBeCloseTo(70);
    expect(example("activation")).toBeCloseTo(45);
    expect(example("cac")).toBe(1500);
    expect(example("paidCac")).toBe(2250);
    expect(example("ltv")).toBeCloseTo(12000);
    expect(example("ltvCac")).toBeCloseTo(8);
    expect(example("payback")).toBeCloseTo(6.25);
    expect(example("quickRatio")).toBeCloseTo(5.714, 2);
    expect(example("nrr")).toBeCloseTo(103);
    expect(example("burnMultiple")).toBeCloseTo(0.758, 2);
    expect(example("runway")).toBe(16);
    // The monthly movements add up to today's MRR.
    expect(EXAMPLE.mrrBase + EXAMPLE.newMrr + EXAMPLE.expansionMrr - EXAMPLE.contractionMrr - EXAMPLE.churnedMrr).toBe(EXAMPLE.mrrNow);
  });

  it("applies dilution with the option pool inside the pre-money", () => {
    expect(example("postMoney")).toBe(1500000);
    expect(example("investorShare")).toBeCloseTo(20);
    expect(example("foundersAfter")).toBeCloseTo(70);
    expect(example("effectivePre")).toBeCloseTo(1050000);
    expect(example("foundersTwoRounds")).toBeCloseTo(56);
    expect(example("safeShare")).toBeCloseTo(10);
  });

  it("measures community, region and country", () => {
    expect(example("participation")).toBeCloseTo(30);
    expect(example("density")).toBeCloseTo(7.5);
    expect(example("survival")).toBeCloseTo(62);
    expect(example("seedToA")).toBeCloseTo(16);
    expect(example("ecosystemValue")).toBe(50000000);
    expect(example("stamSum")).toBeCloseTo(9.9);
    expect(example("stamProduct")).toBeCloseTo(0.73, 2);
  });

  it("reads typed figures and never invents a result", () => {
    const answers = { [calcKey("salesSpend")]: "15 000", [calcKey("newCustomers")]: "0" };
    expect(computeFromAnswers("cac", answers)).toEqual({ missing: false, value: null });
    expect(computeFromAnswers("cac", {})).toEqual({ missing: true, value: null });
    expect(computeFromAnswers("cac", { ...answers, [calcKey("newCustomers")]: "-3" }).missing).toBe(true);
    expect(computeFromAnswers("ruleOf40", { [calcKey("annualGrowth")]: "60", [calcKey("operatingMargin")]: "-25,5" }).value).toBeCloseTo(34.5);
    expect(METRICS.burnMultiple.compute({ ...EXAMPLE, newMrr: 0, expansionMrr: 0 })).toBeNull();
  });
});

describe("Métriques & Croissance course", () => {
  it("has one final assessment covering every step, passed from 10 of 14", () => {
    expect(new Set(course.scenarios.map((s) => s.stepId))).toEqual(new Set(course.steps.map((s) => s.id)));
    const picks = (n: number) =>
      Object.fromEntries(course.scenarios.map((s, i) => [s.id, i < n ? s.correct : (s.correct + 1) % s.options.length]));
    expect(gradeAssessment(course.scenarios, picks(10))).toMatchObject({ total: 14, score: 71, passed: true });
    expect(gradeAssessment(course.scenarios, picks(9)).passed).toBe(false);
  });

  it("exports the cap table of the example and a quoted checklist", () => {
    expect(CAP_TABLE_EXAMPLE.reduce((n, r) => n + r.shares, 0)).toBe(EXAMPLE.shares);
    expect(capTableCsv()).toContain('"Investisseur amorçage","Investisseur","2000","20","300000"');
    expect(toCsv([['a "b"', "c,d"]])).toBe('"a ""b""","c,d"');
    expect(DATA_ROOM.length).toBeGreaterThan(10);
  });
});
