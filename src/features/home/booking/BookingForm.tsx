import { useState } from "react";
import type { FormEvent } from "react";
import { useT } from "../../../lib/i18n/LocalizationProvider";
import { checkBooking, clashMessage, dateValue, findClash, ROOMS, todayIso, tomorrowIso } from "./booking";
import { bookingRecords } from "./bookingLocally";
import type { Booking, BookingProblem, BookingRecord } from "./booking";

export function BookingForm({ onBooked }: { onBooked?: (record: BookingRecord) => void } = {}) {
  const { t } = useT();
  const [what, setWhat] = useState("");
  const [room, setRoom] = useState<string>("Garden");
  const [date, setDate] = useState(() => tomorrowIso());
  const [from, setFrom] = useState("09:00");
  const [to, setTo] = useState("10:00");
  const [problem, setProblem] = useState<BookingProblem | undefined>();
  const [failed, setFailed] = useState(false);
  const [saving, setSaving] = useState(false);

  async function book(event: FormEvent) {
    event.preventDefault();
    setFailed(false);
    const wanted: Booking = { whatItIsFor: what.trim(), room, date: dateValue(date), fromTime: from, toTime: to };
    const refusal = checkBooking({ ...wanted, date }, todayIso());
    if (refusal) {
      setProblem(refusal);
      return;
    }
    setSaving(true);
    try {
      const everything = await bookingRecords.all();
      const sameRoomThatDay = everything.filter((existing) => existing.room === room && String(existing.date).slice(0, 10) === date);
      const clash = findClash(wanted, sameRoomThatDay);
      if (clash) {
        setProblem({ situation: "overlap", message: clashMessage(wanted, clash) });
        return;
      }
      const id = await bookingRecords.create(wanted);
      setProblem(undefined);
      setWhat("");
      onBooked?.({ ...wanted, ItemId: id });
    } catch (reason) {
      console.error("The booking could not be saved.", reason);
      setFailed(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <form className="ds-form rooms-form" onSubmit={book} noValidate>
        <div className="ds-field">
          <label className="ds-label" htmlFor="what">{t("booking.what")}</label>{" "}
          <input className="ds-input" id="what" type="text" placeholder={t("booking.whatPlaceholder")} autoComplete="off" value={what} onChange={(event) => setWhat(event.target.value)} />
        </div>
        <div className="ds-form-row">
          <div className="ds-field">
            <label className="ds-label" htmlFor="room">{t("booking.room")}</label>
            <select className="ds-select" id="room" value={room} onChange={(event) => setRoom(event.target.value)}>
              {ROOMS.map((name) => <option key={name} value={name}>{t(`booking.room.${name}`)}</option>)}
            </select>
          </div>
          <div className="ds-field">
            <label className="ds-label" htmlFor="date">{t("booking.date")}</label>{" "}
            <input className="ds-input" id="date" type="date" value={date} min={todayIso()} onChange={(event) => setDate(event.target.value)} />
          </div>
        </div>
        <div className="ds-form-row">
          <div className="ds-field">
            <label className="ds-label" htmlFor="from">{t("booking.from")}</label>{" "}
            <input className="ds-input" id="from" type="time" value={from} onChange={(event) => setFrom(event.target.value)} />
          </div>
          <div className="ds-field">
            <label className="ds-label" htmlFor="to">{t("booking.to")}</label>{" "}
            <input className="ds-input" id="to" type="time" value={to} onChange={(event) => setTo(event.target.value)} />
          </div>
        </div>
        <div className="ds-form-actions">
          <button className="ds-btn" type="submit" disabled={saving}>{t("booking.book")}</button>
        </div>
      </form>
      {problem ? (
        <div data-state={problem.situation} aria-live="polite" style={{ paddingTop: "16px" }}>
          <div className="ds-notice ds-notice-danger">{problem.message}</div>
        </div>
      ) : null}
      {failed ? (
        <section data-state="error" aria-live="polite">
          <div className="ds-notice ds-notice-danger" style={{ marginTop: "16px" }}>{t("booking.failed")}</div>
        </section>
      ) : null}
    </>
  );
}
