// Ported by Studio from the agreed design .studio/designs/parts/header.html (drawn 294a45bf9a03), at the start of a build.
// Its markup, classes and CSS are the design's: wire real data, translation keys, routes and SDK
// actions into it and change nothing visual. Studio writes it again only when the design is redrawn;
// then `git diff` shows what to carry over.
import type { MouseEvent } from "react";
import "./HeaderPart.css";

export function HeaderPart({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };
  return (
    <div className="studio-part-header" data-part-root="header" style={{ display: "contents" }}>
      <header>
        <div className="ds-bar bf-header-bar">
          <a href="/" className="ds-brand-link" data-goto="home" onClick={goTo("/")}>
            <span className="ds-brand-text bf-brand-text">Meeting room bookings</span>
          </a>
          {" "}
          <span className="ds-spacer" />
          <div className="ds-theme-switch ds-only-wide" role="group" aria-label="Colour mode">
            <button className="ds-active" aria-label="Light">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19" />
              </svg>
            </button>
            {" "}
            <button aria-label="Dark">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
              </svg>
            </button>
            {" "}
            <button aria-label="Auto">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <circle cx="12" cy="12" r="8" />
                <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" />
              </svg>
            </button>
          </div>
          <details className="ds-menu ds-only-wide ds-menu-left">
            <summary className="bf-account-summary" aria-label="Account menu">
              <span className="ds-avatar" data-sample="">MR</span>
              {" "}
              <span className="bf-account-name" data-sample="me.name">Marta Reyes</span>
              {" "}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <div className="ds-menu-list">
              <div className="bf-menu-head">
                <b data-sample="me.name">Marta Reyes</b>
                {" "}
                <span data-sample="me.role">System User</span>
              </div>
              <a>Profile</a>
              {" "}
              <a>Sign out</a>
            </div>
          </details>
          <details className="ds-menu ds-only-narrow ds-menu-left">
            <summary className="ds-menu-button" aria-label="Open the menu">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <div className="ds-menu-list">
              <div className="bf-menu-head">
                <b data-sample="me.name">Marta Reyes</b>
                {" "}
                <span data-sample="me.role">System User</span>
              </div>
              <a>Profile</a>
              {" "}
              <a>Sign out</a>
              <div className="bf-narrow-switches">
                <div className="ds-theme-switch" role="group" aria-label="Colour mode">
                  <button className="ds-active" aria-label="Light">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19" />
                    </svg>
                  </button>
                  {" "}
                  <button aria-label="Dark">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
                    </svg>
                  </button>
                  {" "}
                  <button aria-label="Auto">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <circle cx="12" cy="12" r="8" />
                      <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </details>
        </div>
      </header>
    </div>
  );
}
