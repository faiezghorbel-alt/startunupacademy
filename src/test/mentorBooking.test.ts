import { describe, expect, it } from "vitest";
import { bookingErrors } from "@/lib/mentorBooking";

const now = new Date("2026-12-19T12:00:00");
const valid = { sessionType: "discovery_30" as const, date: "2026-12-22", time: "10:00", agenda: "Revoir mon Lean Canvas et ma cible" };

describe("mentoring session request", () => {
  it("accepts a future date with a described need", () => {
    expect(bookingErrors(valid, now)).toEqual({});
  });
  it("refuses a missing date, a past date and a too short agenda", () => {
    expect(bookingErrors({ ...valid, date: "" }, now).date).toBeTruthy();
    expect(bookingErrors({ ...valid, date: "2026-12-18" }, now).date).toBe("Choisissez une date et une heure à venir.");
    expect(bookingErrors({ ...valid, agenda: "Pitch" }, now).agenda).toBe("Décrivez votre besoin en au moins 10 caractères.");
  });
});
