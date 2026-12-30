// Ported by Studio from the agreed design .studio/designs/screens/home.html (drawn 7e04d28e50cb), at the start of a build.
// Its markup, classes and CSS are the design's: wire real data, translation keys, routes and SDK
// actions into it and change nothing visual. Studio writes it again only when the design is redrawn;
// then `git diff` shows what to carry over.
import "./HomeScreen.css";
import { useT } from "../../lib/i18n/LocalizationProvider";

/** The situations the design shows: the screen as it usually is, then each one drawn. Show the one the real data or request is in. */
export type HomeScreenSituation = "normal" | "empty" | "error" | "overlap" | "missing-name" | "missing-times" | "past-date" | "end-before-start";

export function HomeScreen({ situation = "normal" }: { situation?: HomeScreenSituation; onNavigate?: (path: string) => void }) {
  const { t } = useT();
  return (
    <div className="studio-screen-home" style={{ display: "contents" }}>
      <main data-screen="home">
        {situation === "empty" ? (
          <section data-state="empty">
            <section className="rooms-head">
              <div className="ds-page">
                <div className="ds-page-head">
                  <div>
                    <div className="rooms-dateline">
                      <span className="rooms-eyebrow">{t("home.dateline")}</span>
                    </div>
                    <h1 className="ds-h1" style={{ marginTop: "8px" }}>{t("home.title")}</h1>
                    <p className="ds-muted" style={{ margin: "6px 0 0", fontSize: "17px" }}>{t("home.lead")}</p>
                  </div>
                </div>
              </div>
            </section>
            <div className="ds-page">
              <div className="rooms-body">
                <div className="rooms-main">
                  <section className="rooms-form-wrap" aria-labelledby="rooms-form-title-empty">
                    <h2 className="rooms-form-title" id="rooms-form-title-empty">Book a room</h2>
                    <p className="rooms-form-note">A booking in a room that is already taken is turned down. Rooms touch: one may start at the minute another ends.</p>
                    <form className="ds-form rooms-form">
                      <div className="ds-field">
                        <label className="ds-label" htmlFor="what-empty">What is it for?</label>
                        {" "}
                        <input className="ds-input" id="what-empty" type="text" placeholder="Weekly planning" autoComplete="off" />
                      </div>
                      <div className="ds-form-row">
                        <div className="ds-field">
                          <label className="ds-label" htmlFor="room-empty">Room</label>
                          <select className="ds-select" id="room-empty" defaultValue="Garden">
                            <option>Garden</option>
                            <option>Library</option>
                            <option>Studio</option>
                          </select>
                        </div>
                        <div className="ds-field">
                          <label className="ds-label" htmlFor="date-empty">Date</label>
                          {" "}
                          <input className="ds-input" id="date-empty" type="date" defaultValue="2026-12-31" min="2026-12-30" />
                        </div>
                      </div>
                      <div className="ds-form-row">
                        <div className="ds-field">
                          <label className="ds-label" htmlFor="from-empty">From</label>
                          {" "}
                          <input className="ds-input" id="from-empty" type="time" defaultValue="09:00" />
                        </div>
                        <div className="ds-field">
                          <label className="ds-label" htmlFor="to-empty">To</label>
                          {" "}
                          <input className="ds-input" id="to-empty" type="time" defaultValue="10:00" />
                        </div>
                      </div>
                      <div className="ds-form-actions">
                        <button className="ds-btn" type="submit">Book</button>
                      </div>
                    </form>
                  </section>
                  <section className="ds-section" aria-labelledby="rooms-list-title-empty">
                    <div className="rooms-list-head">
                      <h2 className="ds-h2" id="rooms-list-title-empty">Coming up</h2>
                    </div>
                    <div className="rooms-filter" role="group" aria-label="Filter by room">
                      <button data-room-filter hidden className="ds-chip" style={{ display: "none" }} type="button" aria-pressed="true">All rooms</button>
                      {" "}
                      <button data-room-filter hidden className="ds-chip" style={{ display: "none" }} type="button" aria-pressed="false">Garden</button>
                      {" "}
                      <button data-room-filter hidden className="ds-chip" style={{ display: "none" }} type="button" aria-pressed="false">Library</button>
                      {" "}
                      <button data-room-filter hidden className="ds-chip" style={{ display: "none" }} type="button" aria-pressed="false">Studio</button>
                    </div>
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
                        <b style={{ color: "hsl(var(--foreground))" }}>No upcoming bookings. Book a room above to add the first one.</b>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="rooms-rail" aria-label="The month">
                  <div className="rooms-mini">
                    <div className="rooms-mini-head">December 2026</div>
                    <table>
                      <thead>
                        <tr>
                          <th>M</th>
                          <th>T</th>
                          <th>W</th>
                          <th>T</th>
                          <th>F</th>
                          <th>S</th>
                          <th>S</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="rooms-out">30</td>
                          <td>1</td>
                          <td>2</td>
                          <td>3</td>
                          <td>4</td>
                          <td>5</td>
                          <td>6</td>
                        </tr>
                        <tr>
                          <td>7</td>
                          <td>8</td>
                          <td>9</td>
                          <td>10</td>
                          <td>11</td>
                          <td>12</td>
                          <td>13</td>
                        </tr>
                        <tr>
                          <td>14</td>
                          <td>15</td>
                          <td>16</td>
                          <td>17</td>
                          <td>18</td>
                          <td>19</td>
                          <td>20</td>
                        </tr>
                        <tr>
                          <td>21</td>
                          <td>22</td>
                          <td>23</td>
                          <td>24</td>
                          <td>25</td>
                          <td>26</td>
                          <td>27</td>
                        </tr>
                        <tr>
                          <td>28</td>
                          <td>29</td>
                          <td className="rooms-today">
                            <span>30</span>
                          </td>
                          <td>31</td>
                          <td className="rooms-out">1</td>
                          <td className="rooms-out">2</td>
                          <td className="rooms-out">3</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </aside>
              </div>
            </div>
          </section>
        ) : null}
        {situation !== "empty" ? (
          <div>
            <section className="rooms-head">
              <div className="ds-page">
                <div className="ds-page-head">
                  <div>
                    <div className="rooms-dateline">
                      <span className="rooms-eyebrow">{t("home.dateline")}</span>
                    </div>
                    <h1 className="ds-h1" style={{ marginTop: "8px" }}>{t("home.title")}</h1>
                    <p className="ds-muted" style={{ margin: "6px 0 0", fontSize: "17px" }}>{t("home.lead")}</p>
                  </div>
                  <div className="rooms-dateline" style={{ flexWrap: "nowrap", alignItems: "center" }}>
                    <button hidden className="rooms-arrow" type="button" aria-label="The day before">
                      {" "}
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                        <path d="m15 6-6 6 6 6" />
                      </svg>
                      {" "}
                    </button>
                    {" "}
                    <button hidden className="rooms-arrow" type="button" aria-label="The day after">
                      {" "}
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                        <path d="m9 6 6 6-6 6" />
                      </svg>
                      {" "}
                    </button>
                  </div>
                </div>
              </div>
            </section>
            <div className="ds-page">
              <div className="rooms-body">
                <div className="rooms-main">
                  <section className="rooms-form-wrap" aria-labelledby="rooms-form-title">
                    <h2 className="rooms-form-title" id="rooms-form-title">Book a room</h2>
                    <p className="rooms-form-note">A booking in a room that is already taken is turned down. Rooms touch: one may start at the minute another ends.</p>
                    <form className="ds-form rooms-form">
                      <div className="ds-field">
                        <label className="ds-label" htmlFor="what">What is it for?</label>
                        {" "}
                        <input className="ds-input" id="what" type="text" placeholder="Weekly planning" autoComplete="off" />
                      </div>
                      <div className="ds-form-row">
                        <div className="ds-field">
                          <label className="ds-label" htmlFor="room">Room</label>
                          <select className="ds-select" id="room" defaultValue="Garden">
                            <option>Garden</option>
                            <option>Library</option>
                            <option>Studio</option>
                          </select>
                        </div>
                        <div className="ds-field">
                          <label className="ds-label" htmlFor="date">Date</label>
                          {" "}
                          <input className="ds-input" id="date" type="date" defaultValue="2026-12-31" min="2026-12-30" />
                        </div>
                      </div>
                      <div className="ds-form-row">
                        <div className="ds-field">
                          <label className="ds-label" htmlFor="from">From</label>
                          {" "}
                          <input className="ds-input" id="from" type="time" defaultValue="09:00" />
                        </div>
                        <div className="ds-field">
                          <label className="ds-label" htmlFor="to">To</label>
                          {" "}
                          <input className="ds-input" id="to" type="time" defaultValue="10:00" />
                        </div>
                      </div>
                      <div className="ds-form-actions">
                        <button className="ds-btn" type="submit">Book</button>
                      </div>
                    </form>
                  </section>
                  <section className="ds-section" aria-labelledby="rooms-list-title">
                    <div className="rooms-list-head">
                      <h2 className="ds-h2" id="rooms-list-title">Coming up</h2>
                      <span className="rooms-day-count" style={{ fontFamily: "var(--font-sans)", fontSize: "12px", letterSpacing: "0.1em", textTransform: "uppercase", color: "hsl(var(--muted-foreground))" }} data-sample="">6 bookings</span>
                    </div>
                    <div className="rooms-filter" role="group" aria-label="Filter by room">
                      <button data-room-filter hidden className="ds-chip" style={{ display: "none" }} type="button" aria-pressed="true">All rooms</button>
                      {" "}
                      <button data-room-filter hidden className="ds-chip" style={{ display: "none" }} type="button" aria-pressed="false">Garden</button>
                      {" "}
                      <button data-room-filter hidden className="ds-chip" style={{ display: "none" }} type="button" aria-pressed="false">Library</button>
                      {" "}
                      <button data-room-filter hidden className="ds-chip" style={{ display: "none" }} type="button" aria-pressed="false">Studio</button>
                    </div>
                    <div className="rooms-day">
                      <div className="rooms-day-head">
                        <h2>Today</h2>
                        <span className="rooms-day-count" data-sample="">2 bookings</span>
                      </div>
                      <div className="rooms-day-rows">
                        <div className="rooms-slot is-now" data-sample="Booking#1">
                          <span className="rooms-slot-time" data-sample="Booking#1.fromTime">13:30-14:15</span>
                          {" "}
                          <span className="rooms-slot-body">
                            {" "}
                            <span className="rooms-slot-name" data-sample="Booking#1.whatItIsFor">Press proofs with the printer</span>
                            {" "}
                            <span className="rooms-slot-room" data-sample="Booking#1.room">Studio</span>
                            {" "}
                          </span>
                          {" "}
                          <span className="rooms-slot-end" hidden>
                            {" "}
                            <button className="ds-btn ds-btn-ghost ds-btn-sm" type="button" data-cancel hidden style={{ display: "none" }}>Cancel</button>
                            {" "}
                          </span>
                        </div>
                        <div className="rooms-slot" data-sample="Booking#2">
                          <span className="rooms-slot-time" data-sample="Booking#2.fromTime">16:00-17:00</span>
                          {" "}
                          <span className="rooms-slot-body">
                            {" "}
                            <span className="rooms-slot-name" data-sample="Booking#2.whatItIsFor">Handover with the new editor</span>
                            {" "}
                            <span className="rooms-slot-room" data-sample="Booking#2.room">Garden</span>
                            {" "}
                          </span>
                          {" "}
                          <span className="rooms-slot-end" hidden>
                            {" "}
                            <button className="ds-btn ds-btn-ghost ds-btn-sm" type="button" data-cancel hidden style={{ display: "none" }}>Cancel</button>
                            {" "}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="rooms-day">
                      <div className="rooms-day-head">
                        <h2>Tomorrow</h2>
                        <span className="rooms-day-count" data-sample="">3 bookings</span>
                      </div>
                      <div className="rooms-day-rows">
                        <div className="rooms-slot" data-sample="Booking#3">
                          <span className="rooms-slot-time" data-sample="Booking#3.fromTime">09:00-10:00</span>
                          {" "}
                          <span className="rooms-slot-body">
                            {" "}
                            <span className="rooms-slot-name" data-sample="Booking#3.whatItIsFor">Weekly planning</span>
                            {" "}
                            <span className="rooms-slot-room" data-sample="Booking#3.room">Garden</span>
                            {" "}
                          </span>
                          {" "}
                          <span className="rooms-slot-end" hidden>
                            {" "}
                            <button className="ds-btn ds-btn-ghost ds-btn-sm" type="button" data-cancel hidden style={{ display: "none" }}>Cancel</button>
                            {" "}
                          </span>
                        </div>
                        <div className="rooms-slot" data-sample="Booking#4">
                          <span className="rooms-slot-time" data-sample="Booking#4.fromTime">09:00-10:30</span>
                          {" "}
                          <span className="rooms-slot-body">
                            {" "}
                            <span className="rooms-slot-name" data-sample="Booking#4.whatItIsFor">Interview for the sub-editor post, second round</span>
                            {" "}
                            <span className="rooms-slot-room" data-sample="Booking#4.room">Library</span>
                            {" "}
                          </span>
                          {" "}
                          <span className="rooms-slot-end" hidden>
                            {" "}
                            <button className="ds-btn ds-btn-ghost ds-btn-sm" type="button" data-cancel hidden style={{ display: "none" }}>Cancel</button>
                            {" "}
                          </span>
                        </div>
                        <div className="rooms-slot" data-sample="Booking#5">
                          <span className="rooms-slot-time" data-sample="Booking#5.fromTime">14:00-15:00</span>
                          {" "}
                          <span className="rooms-slot-body">
                            {" "}
                            <span className="rooms-slot-name" data-sample="Booking#5.whatItIsFor">Budget catch-up</span>
                            {" "}
                            <span className="rooms-slot-room" data-sample="Booking#5.room">Library</span>
                            {" "}
                          </span>
                          {" "}
                          <span className="rooms-slot-end" hidden>
                            {" "}
                            <button className="ds-btn ds-btn-ghost ds-btn-sm" type="button" data-cancel hidden style={{ display: "none" }}>Cancel</button>
                            {" "}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="rooms-day">
                      <div className="rooms-day-head">
                        <h2>Friday 1 January</h2>
                        <span className="rooms-day-count" data-sample="">1 booking</span>
                      </div>
                      <div className="rooms-day-rows">
                        <div className="rooms-slot" data-sample="Booking#6">
                          <span className="rooms-slot-time" data-sample="Booking#6.fromTime">10:00-11:30</span>
                          {" "}
                          <span className="rooms-slot-body">
                            {" "}
                            <span className="rooms-slot-name" data-sample="Booking#6.whatItIsFor">Photo shoot for the spring issue cover</span>
                            {" "}
                            <span className="rooms-slot-room" data-sample="Booking#6.room">Studio</span>
                            {" "}
                          </span>
                          {" "}
                          <span className="rooms-slot-end" hidden>
                            {" "}
                            <button className="ds-btn ds-btn-ghost ds-btn-sm" type="button" data-cancel hidden style={{ display: "none" }}>Cancel</button>
                            {" "}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="rooms-day">
                      <div className="rooms-day-head">
                        <h2>Monday 4 January</h2>
                        <span className="rooms-day-count" data-sample="">1 booking</span>
                      </div>
                      <div className="rooms-day-rows">
                        <div className="rooms-slot" data-sample="Booking#7">
                          <span className="rooms-slot-time" data-sample="Booking#7.fromTime">11:00-12:00</span>
                          {" "}
                          <span className="rooms-slot-body">
                            {" "}
                            <span className="rooms-slot-name" data-sample="Booking#7.whatItIsFor">Read-through of the March features list</span>
                            {" "}
                            <span className="rooms-slot-room" data-sample="Booking#7.room">Garden</span>
                            {" "}
                          </span>
                          {" "}
                          <span className="rooms-slot-end" hidden>
                            {" "}
                            <button className="ds-btn ds-btn-ghost ds-btn-sm" type="button" data-cancel hidden style={{ display: "none" }}>Cancel</button>
                            {" "}
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="rooms-foot-note">Bookings that touch do not overlap. Cancel a booking to free the room, then book the time again.</p>
                  </section>
                </div>
                <aside className="rooms-rail" aria-label="The month and today's rooms">
                  <div className="rooms-mini">
                    <div className="rooms-mini-head">December 2026</div>
                    <table>
                      <thead>
                        <tr>
                          <th>M</th>
                          <th>T</th>
                          <th>W</th>
                          <th>T</th>
                          <th>F</th>
                          <th>S</th>
                          <th>S</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="rooms-out">30</td>
                          <td>1</td>
                          <td>2</td>
                          <td>3</td>
                          <td>4</td>
                          <td>5</td>
                          <td>6</td>
                        </tr>
                        <tr>
                          <td>7</td>
                          <td>8</td>
                          <td>9</td>
                          <td>10</td>
                          <td>11</td>
                          <td>12</td>
                          <td>13</td>
                        </tr>
                        <tr>
                          <td>14</td>
                          <td>15</td>
                          <td>16</td>
                          <td>17</td>
                          <td>18</td>
                          <td>19</td>
                          <td>20</td>
                        </tr>
                        <tr>
                          <td>21</td>
                          <td>22</td>
                          <td>23</td>
                          <td>24</td>
                          <td>25</td>
                          <td>26</td>
                          <td>27</td>
                        </tr>
                        <tr>
                          <td>28</td>
                          <td>29</td>
                          <td className="rooms-today">
                            <span>30</span>
                          </td>
                          <td>31</td>
                          <td className="rooms-out">1</td>
                          <td className="rooms-out">2</td>
                          <td className="rooms-out">3</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="rooms-queue">
                    <h2>Today's rooms</h2>
                    <ul>
                      <li>
                        <span className="rooms-q-time">13:30</span>
                        {" "}
                        <span className="rooms-q-name" data-sample="">Press proofs with the printer</span>
                        {" "}
                        <span className="rooms-q-room" data-sample="">Studio</span>
                      </li>
                      <li>
                        <span className="rooms-q-time">16:00</span>
                        {" "}
                        <span className="rooms-q-name" data-sample="">Handover with the new editor</span>
                        {" "}
                        <span className="rooms-q-room" data-sample="">Garden</span>
                      </li>
                      <li>
                        <span className="rooms-q-time">all day</span>
                        {" "}
                        <span className="rooms-q-name">Library free</span>
                      </li>
                    </ul>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        ) : null}
        {situation === "error" ? (
          <section data-state="error">
            <div className="ds-page" style={{ paddingTop: "16px" }}>
              <div className="ds-notice ds-notice-danger">The bookings could not be loaded. Try again in a moment.</div>
            </div>
          </section>
        ) : null}
        {situation === "overlap" ? (
          <section data-state="overlap">
            <div className="ds-page" style={{ paddingTop: "16px" }}>
              <div className="ds-notice ds-notice-danger" data-sample="">Garden is taken from 09:30 to 10:30 (Weekly planning).</div>
            </div>
          </section>
        ) : null}
        {situation === "missing-name" ? (
          <section data-state="missing-name">
            <div className="ds-page" style={{ paddingTop: "16px" }}>
              <div className="ds-notice ds-notice-danger">Give the booking a name.</div>
            </div>
          </section>
        ) : null}
        {situation === "missing-times" ? (
          <section data-state="missing-times">
            <div className="ds-page" style={{ paddingTop: "16px" }}>
              <div className="ds-notice ds-notice-danger">Choose a date, a start and an end time.</div>
            </div>
          </section>
        ) : null}
        {situation === "past-date" ? (
          <section data-state="past-date">
            <div className="ds-page" style={{ paddingTop: "16px" }}>
              <div className="ds-notice ds-notice-danger">Choose today or a later date.</div>
            </div>
          </section>
        ) : null}
        {situation === "end-before-start" ? (
          <section data-state="end-before-start">
            <div className="ds-page" style={{ paddingTop: "16px" }}>
              <div className="ds-notice ds-notice-danger">The end time must be after the start time.</div>
            </div>
          </section>
        ) : null}
      </main>
    </div>
  );
}
