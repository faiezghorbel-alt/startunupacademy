import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { CODE_FORMATS, PROTECTED_COURSES, courseForPath, formatOfCode, generateCode, normalizeCode } from "@/lib/courseAccess";
import { STATIONS } from "@/lib/homeJourney";

const app = readFileSync(resolve(__dirname, "../App.tsx"), "utf8");
const gated = app.slice(app.indexOf("<Route element={<CourseCodeGate />}>"), app.indexOf("</Route>", app.indexOf("<Route element={<CourseCodeGate />}>")));
const paths = (source: string) => [...source.matchAll(/<Route path="([^"]+)"/g)].map((m) => m[1]);

describe("course access codes", () => {
  it("asks a code on every course page", () => {
    const courseRoutes = paths(app).filter((p) => p.startsWith("/formation/") || p === "/startups");
    for (const path of courseRoutes) {
      expect(paths(gated), path).toContain(path);
      expect(courseForPath(path), path).toBeDefined();
    }
    expect(PROTECTED_COURSES).toHaveLength(courseRoutes.length);
    expect(courseForPath("/Formation/Effectuation/")?.slug).toBe("effectuation");
    expect(courseForPath("/formations")).toBeUndefined();
  });

  it("gives codes of different forms that the server accepts (5 to 50 characters)", () => {
    for (const { id } of CODE_FORMATS) {
      for (const course of PROTECTED_COURSES) {
        const code = generateCode(id, course.prefix);
        expect(formatOfCode(code)).toBe(id);
        expect(normalizeCode(code)).toBe(code);
        expect(code.length).toBeGreaterThanOrEqual(5);
        expect(code.length).toBeLessThanOrEqual(50);
      }
    }
  });

  it("reads a code however the learner types it", () => {
    expect(normalizeCode("  jasmin olive phare 47 ")).toBe("JASMIN-OLIVE-PHARE-47");
    expect(normalizeCode("48291573")).toBe("4829-1573");
    expect(normalizeCode("eff–7k4q–9mxa")).toBe("EFF-7K4Q-9MXA");
  });

  it("only links the home journey to existing pages", () => {
    const all = paths(app);
    for (const station of STATIONS) {
      for (const { to } of [...station.actions, station.course]) expect(all, to).toContain(to);
    }
  });
});
