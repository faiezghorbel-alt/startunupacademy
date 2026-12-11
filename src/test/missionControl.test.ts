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
