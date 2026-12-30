import type { BookingRecord } from "./booking";

export type DayGroup = { day: string; heading: string; bookings: BookingRecord[] };

export type Upcoming = {
  /** Every booking dated today or later, sorted by day and then start time. */
  coming: BookingRecord[];
  /** The same, grouped under a heading for each day, earliest first. */
  days: DayGroup[];
};

/** The day part of a booking's date, whether it was saved as `2026-12-31` or as a full time. */
export function bookingDay(record: BookingRecord): string {
  return String(record.date ?? "").slice(0, 10);
}

/** Where a stored time hides the range: `13:30-14:15` becomes a from and a to. */
export function bookingTimes(record: BookingRecord): { fromTime: string; toTime: string } {
  const from = String(record.fromTime ?? "");
  const to = String(record.toTime ?? "");
  if (from && to) return { fromTime: from, toTime: to };
  const [start = "", end = ""] = from.split("-");
  return { fromTime: start, toTime: end };
}

function label(day: string, today: string): string {
  const [year = 2026, month = 1, date = 1] = day.split("-").map(Number);
  const stamp = new Date(year, month - 1, date);
  const [ty = 2026, tm = 1, td = 1] = today.split("-").map(Number);
  const todayStamp = new Date(ty, tm - 1, td);
  const gap = Math.round((stamp.getTime() - todayStamp.getTime()) / 86_400_000);
  if (gap === 0) return "Today";
  if (gap === 1) return "Tomorrow";
  const weekday = new Intl.DateTimeFormat("en-GB", { weekday: "long" }).format(stamp);
  const dayOfMonth = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long" }).format(stamp);
  return `${weekday} ${dayOfMonth}`;
}

/** Today's groups from every booking: past days left out, each day in time order. */
export function upcoming(records: BookingRecord[], today: string, room?: string): Upcoming {
  const coming = records
    .filter((record) => bookingDay(record) >= today)
    .filter((record) => !room || record.room === room)
    .sort((a, b) => {
      const dayCompare = bookingDay(a).localeCompare(bookingDay(b));
      if (dayCompare !== 0) return dayCompare;
      return bookingTimes(a).fromTime.localeCompare(bookingTimes(b).fromTime);
    });

  const byDay = new Map<string, BookingRecord[]>();
  for (const record of coming) {
    const day = bookingDay(record);
    byDay.set(day, [...(byDay.get(day) ?? []), record]);
  }
  const days = [...byDay.entries()].map(([day, bookings]) => ({ day, heading: label(day, today), bookings }));
  return { coming, days };
}

/** Today's bookings in time order, for the rail beside the list. */
export function todayInTimeOrder(records: BookingRecord[], today: string): BookingRecord[] {
  return records
    .filter((record) => bookingDay(record) === today)
    .sort((a, b) => bookingTimes(a).fromTime.localeCompare(bookingTimes(b).fromTime));
}
