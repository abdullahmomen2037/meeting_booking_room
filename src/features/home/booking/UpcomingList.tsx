import { useEffect, useState } from "react";
import { useT } from "../../../lib/i18n/LocalizationProvider";
import { ROOMS, todayIso } from "./booking";
import { bookingRecords } from "./bookingLocally";
import { bookingDay, bookingTimes, upcoming } from "./upcoming";
import type { BookingRecord } from "./booking";
import type { Upcoming } from "./upcoming";

export type BookingListState = "loading" | "ready" | "error";

const FILTERS = ["All rooms", ...ROOMS] as const;

/** Told when the bookings change, so the rail and the form beside the list stay in step. */
type Props = {
  /** A booking just added by the form above the list. */
  added?: BookingRecord;
  /** Told when bookings are added or cancelled, so the rail beside the list stays in step. */
  onChanged?: (records: BookingRecord[]) => void;
};

export function UpcomingList({ added, onChanged }: Props) {
  const addedId = added?.ItemId;
  const { t } = useT();
  const [records, setRecords] = useState<BookingRecord[]>([]);
  const [state, setState] = useState<BookingListState>("loading");
  const [room, setRoom] = useState<string>("All rooms");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let live = true;
    setState("loading");
    bookingRecords
      .all()
      .then((found) => {
        if (!live) return;
        setRecords(found);
        setState("ready");
        onChanged?.(found);
      })
      .catch((reason) => {
        console.error("The bookings could not be loaded.", reason);
        if (live) setState("error");
      });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt]);

  useEffect(() => {
    if (!addedId) return;
    setRecords((current) => (current.some((one) => one.ItemId === addedId) ? current : [...current, added as BookingRecord]));
  }, [addedId]);

  const today = todayIso();
  const shown: Upcoming = upcoming(records, today, room === "All rooms" ? undefined : room);

  async function cancel(record: BookingRecord) {
    try {
      await bookingRecords.remove(record.ItemId);
    } catch (reason) {
      console.error("The booking could not be cancelled.", reason);
      setState("error");
      return;
    }
    const left = records.filter((one) => one.ItemId !== record.ItemId);
    setRecords(left);
    setState("ready");
    onChanged?.(left);
  }

  const filterName = (name: string) => (name === "All rooms" ? t("list.allRooms") : t(`booking.room.${name}`));
  const count = (n: number) => (n === 1 ? t("list.one") : t("list.many").replace("{n}", String(n)));

  if (state === "loading") {
    return (
      <section className="ds-section" aria-labelledby="rooms-list-title" aria-busy="true">
        <div className="rooms-list-head">
          <h2 className="ds-h2" id="rooms-list-title">{t("list.title")}</h2>
        </div>
        <p className="ds-muted" style={{ margin: 0 }}>{t("list.loading")}</p>
      </section>
    );
  }

  if (state === "error") {
    return (
      <section className="ds-section" aria-labelledby="rooms-list-title">
        <div className="rooms-list-head">
          <h2 className="ds-h2" id="rooms-list-title">{t("list.title")}</h2>
        </div>
        <div className="ds-notice ds-notice-danger" role="alert">{t("list.failed")}</div>
        <div className="ds-form-actions" style={{ marginTop: "12px" }}>
          <button className="ds-btn ds-btn-ghost ds-btn-sm" type="button" onClick={() => setAttempt((n) => n + 1)}>{t("list.retry")}</button>
        </div>
      </section>
    );
  }

  return (
    <section className="ds-section" aria-labelledby="rooms-list-title">
      <div className="rooms-list-head">
        <h2 className="ds-h2" id="rooms-list-title">{t("list.title")}</h2>
        {shown.coming.length > 0 ? <span className="rooms-hint ds-muted">{count(shown.coming.length)}</span> : null}
      </div>
      <div className="rooms-filter" role="group" aria-label={t("list.filterLabel")}>
        {FILTERS.map((name, index) => (
          <span key={name}>
            {index > 0 ? " " : null}
            <button className="ds-chip" type="button" aria-pressed={room === name} onClick={() => setRoom(name)}>
              {filterName(name)}
            </button>
          </span>
        ))}
      </div>
      {shown.coming.length === 0 ? (
        <div style={{ borderTop: "1px solid hsl(var(--border))", paddingTop: "calc(24px * var(--space-scale, 1))" }}>
          <div className="ds-empty">
            <span className="ds-empty-icon">
              {" "}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M8 3v4M16 3v4M3 10h18" />
              </svg>
              {" "}
            </span>
            {" "}
            <b style={{ color: "hsl(var(--foreground))" }}>{t("list.empty")}</b>
          </div>
        </div>
      ) : (
        <>
          {shown.days.map((group) => (
            <div className="rooms-day" key={group.day}>
              <div className="rooms-day-head">
                <h2>{group.heading}</h2>
                <span className="rooms-day-count">{count(group.bookings.length)}</span>
              </div>
              <div className="rooms-day-rows">
                {group.bookings.map((record) => {
                  const { fromTime, toTime } = bookingTimes(record);
                  const isToday = bookingDay(record) === today;
                  return (
                    <div className={`rooms-slot${isToday ? " is-now" : ""}`} key={record.ItemId}>
                      <span className="rooms-slot-time">{`${fromTime}-${toTime}`}</span>
                      {" "}
                      <span className="rooms-slot-body">
                        {" "}
                        <span className="rooms-slot-name">{record.whatItIsFor}</span>
                        {" "}
                        <span className="rooms-slot-room">{t(`booking.room.${record.room}`)}</span>
                        {" "}
                      </span>
                      {" "}
                      <span className="rooms-slot-end">
                        {" "}
                        <button className="ds-btn ds-btn-ghost ds-btn-sm" type="button" onClick={() => cancel(record)}>{t("list.cancel")}</button>
                        {" "}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
          <p className="rooms-foot-note">{t("list.footNote")}</p>
        </>
      )}
    </section>
  );
}
