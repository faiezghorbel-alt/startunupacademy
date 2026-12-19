import { describe, it, expect, vi, afterEach } from "vitest";
import { completedSessionsCount, createThrottledRefresh, joinFilled, sessionStatusLabel, upcomingSessions } from "@/lib/missionControl";

const now = new Date("2026-12-11T12:00:00Z");
const inDays = (n: number) => new Date(now.getTime() + n * 86_400_000).toISOString();

afterEach(() => vi.useRealTimers());

describe("Mission Control founder view rules", () => {
  const sessions = [
    { id: "past-scheduled", scheduled_at: inDays(-2), status: "scheduled" },
    { id: "future-late", scheduled_at: inDays(9), status: "confirmed" },
    { id: "future-soon", scheduled_at: inDays(1), status: "scheduled" },
    { id: "future-cancelled", scheduled_at: inDays(3), status: "cancelled" },
    { id: "future-completed", scheduled_at: inDays(4), status: "completed" },
    { id: "past-completed", scheduled_at: inDays(-7), status: "completed" },
    { id: "no-date", scheduled_at: null, status: "scheduled" },
  ];

  it("keeps only future sessions that are neither finished nor cancelled", () => {
    expect(upcomingSessions(sessions, now).map((s) => s.id)).toEqual(["future-soon", "future-late"]);
  });

  it("counts finished sessions separately for the score", () => {
    expect(completedSessionsCount(sessions)).toBe(2);
  });

  it("translates session statuses", () => {
    expect(sessionStatusLabel("pending")).toBe("En attente");
    expect(sessionStatusLabel("confirmed")).toBe("Confirmée");
    expect(sessionStatusLabel("completed")).toBe("Terminée");
  });

  it("shows only the filled-in header fields", () => {
    expect(joinFilled(["AgriTN", "", "Sfax"])).toBe("AgriTN · Sfax");
    expect(joinFilled([null, undefined, "  "])).toBe("");
  });

  it("groups realtime refreshes to one per second", () => {
    vi.useFakeTimers();
    const run = vi.fn();
    const t = createThrottledRefresh(run, 1000);
    t.trigger(); t.trigger(); t.trigger();
    expect(run).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(999);
    expect(run).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(1);
    expect(run).toHaveBeenCalledTimes(2);
    vi.advanceTimersByTime(5000);
    expect(run).toHaveBeenCalledTimes(2);
  });
});

import { healthScore, healthTone, nextDeadline, openApplicationsCount, weeklyActions, HEALTH_WEIGHTS } from "@/lib/missionControl";

describe("Founder view: score, indicators and weekly actions", () => {
  const base = {
    profileScore: 100, hasStrategicAccess: false, projects: [], deadline: null,
    formationsCount: 1, upcomingSessionsCount: 1, applicationsCount: 1, dealsCount: 1, marketReportsCount: 1,
    stage: "MVP", now,
  };

  it("weights the score: profile 25 %, project 30 %, mentoring 20 %, formations 15 %, documents 10 %", () => {
    expect(HEALTH_WEIGHTS).toEqual({ profile: 0.25, project: 0.3, mentoring: 0.2, formations: 0.15, documents: 0.1 });
    const zero = { profile: 0, project: 0, mentoring: 0, formations: 0, documents: 0 };
    expect(healthScore({ ...zero, profile: 100 })).toBe(25);
    expect(healthScore({ ...zero, project: 100 })).toBe(30);
    expect(healthScore({ ...zero, mentoring: 100 })).toBe(20);
    expect(healthScore({ ...zero, formations: 100 })).toBe(15);
    expect(healthScore({ ...zero, documents: 100 })).toBe(10);
    expect(healthScore({ profile: 100, project: 100, mentoring: 100, formations: 100, documents: 100 })).toBe(100);
  });

  it("shows no red gauge while nothing has been started", () => {
    expect(healthTone({ profile: 60, project: 0, mentoring: 0, formations: 0, documents: 0 })).toBe("neutral");
    expect(healthTone({ profile: 60, project: 20, mentoring: 0, formations: 0, documents: 0 })).toBe("danger");
    expect(healthTone({ profile: 100, project: 100, mentoring: 100, formations: 50, documents: 0 })).toBe("success");
  });

  it("counts only applications in progress", () => {
    const apps = ["shortlist", "preparing", "submitted", "interview", "accepted", "rejected"].map((status) => ({ status }));
    expect(openApplicationsCount(apps)).toBe(3);
  });

  it("picks the soonest date still to come", () => {
    const d = nextDeadline({
      milestones: [
        { status: "completed", due_date: inDays(1), title: "done" },
        { status: "pending", due_date: inDays(5), title: "Pitch" },
        { status: "pending", due_date: inDays(-3), title: "late" },
      ],
      applications: [
        { status: "submitted", next_action_date: inDays(3), next_action: "Entretien" },
        { status: "rejected", next_action_date: inDays(1), next_action: "closed" },
      ],
      sessions: [{ scheduled_at: inDays(4), status: "confirmed" }],
    }, now);
    expect(d).toMatchObject({ kind: "application", title: "Entretien" });
    expect(nextDeadline({}, now)).toBeNull();
  });

  it("lists at most 3 actions, most urgent first", () => {
    const acts = weeklyActions({
      ...base, profileScore: 40, hasStrategicAccess: true,
      projects: [{ id: "p1", name: "AgriTN", is_blocked: true }],
      deadline: { kind: "session", date: inDays(2), title: null },
      formationsCount: 0, upcomingSessionsCount: 0, applicationsCount: 0,
    });
    expect(acts.map((a) => a.id)).toEqual(["unblockProject", "deadline", "completeProfile"]);
  });

  it("never offers the Strategic Pole to a user without access", () => {
    const ctx = { ...base, formationsCount: 0, upcomingSessionsCount: 0, applicationsCount: 0, dealsCount: 0, marketReportsCount: 0 };
    const without = weeklyActions({ ...ctx, projects: [{ id: "p1", is_blocked: true }] }, 20);
    expect(without.some((a) => a.url.startsWith("/pole-strategique"))).toBe(false);
    const withAccess = weeklyActions({ ...ctx, hasStrategicAccess: true }, 20);
    expect(withAccess.map((a) => a.id)).toContain("startStrategic");
  });

  it("ignores a deadline further than 7 days away and falls back when nothing is left", () => {
    const acts = weeklyActions({ ...base, deadline: { kind: "milestone", date: inDays(20), title: "x" } });
    expect(acts.map((a) => a.id)).toEqual(["allGood"]);
  });
});

import { latestFeedbacks } from "@/lib/missionControl";

describe("mentor feedback shown to the founder", () => {
  it("keeps only dated feedback, most recent first", () => {
    const sessions = [
      { id: "a", mentor_feedback: "Clarifier la cible", mentor_feedback_at: "2026-11-02T10:00:00Z" },
      { id: "b", mentor_feedback: "  ", mentor_feedback_at: "2026-12-01T10:00:00Z" },
      { id: "c", mentor_feedback: null, mentor_feedback_at: null },
      { id: "d", mentor_feedback: "Bon pitch", mentor_feedback_at: "2026-12-10T10:00:00Z" },
    ];
    expect(latestFeedbacks(sessions).map((s) => s.id)).toEqual(["d", "a"]);
  });
});
