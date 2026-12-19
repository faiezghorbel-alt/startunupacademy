import { z } from "zod";

export const SESSION_TYPE_IDS = ["discovery_30", "deep_60", "recurring"] as const;

/** What a founder must fill in to ask a mentor for a session. `now` is injectable for tests. */
export const bookingSchema = (now: Date = new Date()) =>
  z
    .object({
      sessionType: z.enum(SESSION_TYPE_IDS, { message: "Choisissez un type de session." }),
      date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choisissez une date."),
      time: z.string().regex(/^\d{2}:\d{2}$/, "Choisissez une heure."),
      agenda: z
        .string()
        .trim()
        .min(10, "Décrivez votre besoin en au moins 10 caractères.")
        .max(1000, "L'agenda ne doit pas dépasser 1 000 caractères."),
    })
    .refine((v) => new Date(`${v.date}T${v.time}:00`).getTime() > now.getTime(), {
      message: "Choisissez une date et une heure à venir.",
      path: ["date"],
    });

export type BookingForm = z.input<ReturnType<typeof bookingSchema>>;

/** First error message per field, ready to show under the inputs. */
export function bookingErrors(form: BookingForm, now: Date = new Date()): Partial<Record<keyof BookingForm, string>> {
  const result = bookingSchema(now).safeParse(form);
  if (result.success) return {};
  const errors: Partial<Record<keyof BookingForm, string>> = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as keyof BookingForm;
    if (key && !errors[key]) errors[key] = issue.message;
  }
  return errors;
}
