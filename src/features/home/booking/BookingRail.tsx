import { useEffect, useMemo, useState } from "react";
import { useT } from "../../../lib/i18n/LocalizationProvider";
import { ROOMS } from "./booking";

type BookingRailProps = {
  /** `2026-12-31` for the month to draw. */
  month?: string;
  today?: string;
  /** The bookings of today, in time order, as they are listed. */
  todayBookings?: { fromTime: string; whatItIsFor: string; room: string }[];
};

const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];

function parts(iso: string) {
  const [year = 2026, month = 12] = iso.split("-").map(Number);
  return { year, month };
}

export function BookingRail({ month, today, todayBookings = [] }: BookingRailProps) {
  const { t } = useT();
  const stamp = today ?? new Date().toISOString().slice(0, 10);
  const shownMonth = month ?? stamp;
  const { year, month: monthNumber } = parts(shownMonth);
  const [label, setLabel] = useState("");

  const cells = useMemo(() => buildCells(year, monthNumber), [year, monthNumber]);
  useEffect(() => setLabel(new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" }).format(new Date(year, monthNumber - 1, 1))), [year, monthNumber]);
  const booked = new Set(todayBookings.map((booking) => booking.room));

  return (
    <aside className="rooms-rail" aria-label={t("rail.label")}>
      <div className="rooms-mini">
        <div className="rooms-mini-head">{label}</div>
        <table>
          <thead>
            <tr>{WEEKDAYS.map((day, index) => <th key={index}>{day}</th>)}</tr>
          </thead>
          <tbody>
            {group(cells).map((week, rowIndex) => (
              <tr key={rowIndex}>
                {week.map((cell, index) => (
                  <td key={index} className={cell.outside ? "rooms-out" : cell.isToday ? "rooms-today" : undefined}>
                    {cell.isToday ? <span>{cell.day}</span> : cell.day}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="rooms-queue">
        <h2>{t("rail.today")}</h2>
        <ul>
          {todayBookings.map((booking, index) => (
            <li key={index}>
              <span className="rooms-q-time">{booking.fromTime}</span>{" "}
              <span className="rooms-q-name">{booking.whatItIsFor}</span>{" "}
              <span className="rooms-q-room">{booking.room}</span>
            </li>
          ))}
          {ROOMS.filter((room) => !booked.has(room)).map((room) => (
            <li key={room}>
              <span className="rooms-q-time">{t("rail.allDay")}</span>{" "}
              <span className="rooms-q-name">{t("rail.free").replace("{room}", room)}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

type Cell = { day: number; outside: boolean; isToday: boolean };

function buildCells(year: number, month: number): Cell[] {
  const first = new Date(year, month - 1, 1);
  const offset = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month, 0).getDate();
  const daysInPrev = new Date(year, month - 1, 0).getDate();
  const todayStamp = new Date();
  const cells: Cell[] = [];
  for (let index = offset - 1; index >= 0; index--) cells.push({ day: daysInPrev - index, outside: true, isToday: false });
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({ day, outside: false, isToday: todayStamp.getFullYear() === year && todayStamp.getMonth() + 1 === month && todayStamp.getDate() === day });
  }
  while (cells.length % 7 !== 0) cells.push({ day: cells.length - offset - daysInMonth + 1, outside: true, isToday: false });
  return cells;
}

function group(cells: Cell[]): Cell[][] {
  const weeks: Cell[][] = [];
  for (let start = 0; start < cells.length; start += 7) weeks.push(cells.slice(start, start + 7));
  return weeks;
}
