import type { BlocksRecord } from "../../../lib/blocks/records";

export const ROOMS = ["Garden", "Library", "Studio"] as const;
export type Room = (typeof ROOMS)[number];

export type Booking = {
  whatItIsFor: string;
  room: string;
  date: string;
  fromTime: string;
  toTime: string;
};

export type BookingRecord = Booking & BlocksRecord;

export type BookingSituation = "missing-name" | "missing-times" | "past-date" | "end-before-start" | "overlap";

export type BookingProblem = { situation: BookingSituation; message: string };

/** `2026-12-31` in the person's own time zone, as the date picker writes it. */
export function todayIso(now = new Date()): string {
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function tomorrowIso(now = new Date()): string {
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  return todayIso(next);
}

/** The day the booking is for, as a full time the gateway accepts. */
export function dateValue(date: string): string {
  return `${date}T00:00:00.000Z`;
}

/** Minutes since midnight, from `HH:mm`. */
function minutes(time: string): number {
  const [hours = "0", mins = "0"] = time.split(":");
  return Number(hours) * 60 + Number(mins);
}

export function timesCross(a: { fromTime: string; toTime: string }, b: { fromTime: string; toTime: string }): boolean {
  return minutes(a.fromTime) < minutes(b.toTime) && minutes(b.fromTime) < minutes(a.toTime);
}

export function formatTimes(fromTime: string, toTime: string): string {
  return `${fromTime} to ${toTime}`;
}

/** The checks the form runs before anything is saved; the first one that fails is the one shown. */
export function checkBooking(input: Booking, today: string): BookingProblem | undefined {
  const whatItIsFor = input.whatItIsFor.trim();
  if (!whatItIsFor) return { situation: "missing-name", message: "Give the booking a name." };
  if (!input.date || !input.fromTime || !input.toTime) return { situation: "missing-times", message: "Choose a date, a start and an end time." };
  if (input.date < today) return { situation: "past-date", message: "Choose today or a later date." };
  if (minutes(input.toTime) <= minutes(input.fromTime)) return { situation: "end-before-start", message: "The end time must be after the start time." };
  return undefined;
}

/** The first booking in the same room that day whose times cross the wanted ones. */
export function findClash(input: Booking, sameRoomThatDay: BookingRecord[]): BookingRecord | undefined {
  return sameRoomThatDay.find((existing) => timesCross(input, existing));
}

export function clashMessage(input: Booking, clash: BookingRecord): string {
  return `${input.room} is taken from ${formatTimes(clash.fromTime, clash.toTime)} (${clash.whatItIsFor}).`;
}
