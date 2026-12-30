// Ported by Studio from the agreed design .studio/designs/screens/home.html (drawn 7e04d28e50cb), at the start of a build.
// Its markup, classes and CSS are the design's: wire real data, translation keys, routes and SDK
// actions into it and change nothing visual. Studio writes it again only when the design is redrawn;
// then `git diff` shows what to carry over.
import { useState } from "react";
import "./HomeScreen.css";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { BookingForm } from "./booking/BookingForm";
import { UpcomingList } from "./booking/UpcomingList";
import { BookingRail } from "./booking/BookingRail";
import { todayIso } from "./booking/booking";
import { bookingDay, bookingTimes, todayInTimeOrder } from "./booking/upcoming";
import type { BookingRecord } from "./booking/booking";

/** The situations the design shows: the screen as it usually is, then each one drawn. Show the one the real data or request is in. */
export type HomeScreenSituation =
  | "normal"
  | "empty"
  | "error"
  | "overlap"
  | "missing-name"
  | "missing-times"
  | "past-date"
  | "end-before-start";

export function HomeScreen({
  situation = "normal",
}: {
  situation?: HomeScreenSituation;
  onNavigate?: (path: string) => void;
}) {
  const { t } = useT();
  const [added, setAdded] = useState<BookingRecord | undefined>();
  const [every, setEvery] = useState<BookingRecord[]>([]);
  const railToday = todayInTimeOrder(every, todayIso()).map((one) => ({ whatItIsFor: one.whatItIsFor, room: one.room, ...bookingTimes(one) }));
  return (
    <div className="studio-screen-home">
      <main data-screen="home">
        <section className="rooms-head">
          <div className="ds-page">
            <div className="ds-page-head">
              <div>
                <div className="rooms-dateline">
                  <span className="rooms-eyebrow">{t("home.dateline")}</span>
                </div>
                <h1 className="ds-h1" style={{ marginTop: "8px" }}>
                  {t("home.title")}
                </h1>
                <p
                  className="ds-muted"
                  style={{ margin: "6px 0 0", fontSize: "17px" }}
                >
                  {t("home.lead")}
                </p>
              </div>
            </div>
          </div>
        </section>
        <div className="ds-page">
          <div className="rooms-body">
            <div className="rooms-main">
              <section
                className="rooms-form-wrap"
                aria-labelledby="rooms-form-title"
              >
                <h2 className="rooms-form-title" id="rooms-form-title">
                  {t("list.formTitle")}
                </h2>
                <p className="rooms-form-note">{t("list.formNote")}</p>
                  <BookingForm onBooked={setAdded} />
              </section>
              <UpcomingList added={added} onChanged={setEvery} />
            </div>
            <BookingRail today={todayIso()} todayBookings={railToday} />
          </div>
        </div>
        {situation === "error" ? (
          <section data-state="error">
            <div className="ds-page" style={{ paddingTop: "16px" }}>
              <div className="ds-notice ds-notice-danger">
                The bookings could not be loaded. Try again in a moment.
              </div>
            </div>
          </section>
        ) : null}
        {situation === "overlap" ? (
          <section data-state="overlap">
            <div className="ds-page" style={{ paddingTop: "16px" }}>
              <div className="ds-notice ds-notice-danger" data-sample="">
                Garden is taken from 09:30 to 10:30 (Weekly planning).
              </div>
            </div>
          </section>
        ) : null}
        {situation === "missing-name" ? (
          <section data-state="missing-name">
            <div className="ds-page" style={{ paddingTop: "16px" }}>
              <div className="ds-notice ds-notice-danger">
                Give the booking a name.
              </div>
            </div>
          </section>
        ) : null}
        {situation === "missing-times" ? (
          <section data-state="missing-times">
            <div className="ds-page" style={{ paddingTop: "16px" }}>
              <div className="ds-notice ds-notice-danger">
                Choose a date, a start and an end time.
              </div>
            </div>
          </section>
        ) : null}
        {situation === "past-date" ? (
          <section data-state="past-date">
            <div className="ds-page" style={{ paddingTop: "16px" }}>
              <div className="ds-notice ds-notice-danger">
                Choose today or a later date.
              </div>
            </div>
          </section>
        ) : null}
        {situation === "end-before-start" ? (
          <section data-state="end-before-start">
            <div className="ds-page" style={{ paddingTop: "16px" }}>
              <div className="ds-notice ds-notice-danger">
                The end time must be after the start time.
              </div>
            </div>
          </section>
        ) : null}
      </main>
    </div>
  );
}
