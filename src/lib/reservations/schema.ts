import { z } from "zod";

export const OCCASION_OPTIONS = [
  "Casual dining",
  "Birthday",
  "Anniversary",
  "Friends gathering",
  "Private celebration",
  "Other",
] as const;

export const TIME_SLOTS = [
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
  "22:30",
  "23:00",
] as const;

export const reservationSchema = z.object({
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please select a valid date."),
  time: z.enum(TIME_SLOTS, {
    message: "Please select a preferred time between 3:00 PM and 11:00 PM.",
  }),
  guests: z.coerce
    .number()
    .int()
    .min(1, "At least 1 guest is required.")
    .max(12, "For groups over 12, please call +91 8948455656."),
  occasion: z.enum(OCCASION_OPTIONS, {
    message: "Please select an occasion.",
  }),
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name is too long."),
  mobile: z
    .string()
    .trim()
    .regex(/^[+\d\s-]{10,16}$/, "Please enter a valid mobile number."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  specialRequests: z
    .string()
    .trim()
    .max(300, "Special requests must be 300 characters or fewer.")
    .optional()
    .or(z.literal("")),
});

export type ReservationInput = z.infer<typeof reservationSchema>;

export function isSlotInPastKolkata(dateStr: string, timeStr: string): boolean {
  const slotIso = `${dateStr}T${timeStr}:00+05:30`;
  const slotMs = new Date(slotIso).getTime();
  if (Number.isNaN(slotMs)) return true;
  return slotMs <= Date.now();
}

export function getTodayKolkata(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}
