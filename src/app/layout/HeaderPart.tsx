// Ported by Studio from the agreed design .studio/designs/parts/header.html (drawn 294a45bf9a03), at the start of a build.
// Its markup, classes and CSS are the design's: real data, translation keys, routes and SDK actions are wired in.
import type { MouseEvent } from "react";
import { useAuth } from "../providers/AuthProvider";
import { useCurrentUser, userDisplayName, userInitials } from "../../features/profile/useCurrentUser";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { useClosableMenu } from "../../features/auth/UseAccountMenu";
import { ThemeSwitch } from "../../features/theme/ThemeSwitch";
import "./HeaderPart.css";

function accountRole(roles: unknown): string {
  const plain = Array.isArray(roles) ? roles : roles && typeof roles === "object" ? Object.values(roles).flat() : [];
  const first = plain.map((role) => String(role)).find(Boolean);
  return first ? first.replace(/[-_]+/g, " ").replace(/^\w/, (letter) => letter.toUpperCase()) : "";
}

export function HeaderPart({ onNavigate, hideAccount = false }: { onNavigate?: (path: string) => void; hideAccount?: boolean }) {
  const { logout } = useAuth();
  const { t } = useT();
  const me = useCurrentUser();
  const { ref, close } = useClosableMenu<HTMLDivElement>();
  const person = me.data?.data;
  const name = userDisplayName(person) || (me.isLoading ? t("account.loading") : "");
  const role = accountRole(person?.roles);

  const goTo = (path: string) => (event: MouseEvent) => {
    if (!onNavigate) return;
    event.preventDefault();
    close();
    onNavigate(path);
  };

  async function signOut() {
    close();
    await logout();
    onNavigate?.("/login");
  }

  const head = (
    <div className="bf-menu-head">
      <b>{name}</b>
      {role ? <span>{role}</span> : null}
    </div>
  );

  return (
    <div className="studio-part-header" data-part-root="header" style={{ display: "contents" }} ref={ref}>
      <header>
        <div className="ds-bar bf-header-bar">
          <a href="/" className="ds-brand-link" data-goto="home" onClick={goTo("/")}>
            <span className="ds-brand-text bf-brand-text">{t("app.name")}</span>
          </a>
          {" "}
          <span className="ds-spacer" />
          {hideAccount ? null : (
            <>
              <div className="ds-only-wide">
                <ThemeSwitch />
              </div>
              <details className="ds-menu ds-only-wide ds-menu-left">
                <summary className="bf-account-summary" aria-label={t("account.menu")}>
                  <span className="ds-avatar">{userInitials(person)}</span>
                  {" "}
                  <span className="bf-account-name">{name}</span>
                  {" "}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                    <path d="m6 9 6 6-6-6" />
                  </svg>
                </summary>
                <div className="ds-menu-list">
                  {head}
                  <a href="/profile" onClick={goTo("/profile")}>{t("nav.profile")}</a>
                  {" "}
                  <a href="/login" onClick={(event) => { event.preventDefault(); void signOut(); }}>{t("nav.logout")}</a>
                </div>
              </details>
              <details className="ds-menu ds-only-narrow ds-menu-left">
                <summary className="ds-menu-button" aria-label={t("account.openMenu")}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                    <path d="M4 7h16M4 12h16M4 17h16" />
                  </svg>
                </summary>
                <div className="ds-menu-list">
                  {head}
                  <a href="/profile" onClick={goTo("/profile")}>{t("nav.profile")}</a>
                  {" "}
                  <a href="/login" onClick={(event) => { event.preventDefault(); void signOut(); }}>{t("nav.logout")}</a>
                  <div className="bf-narrow-switches">
                    <ThemeSwitch />
                  </div>
                </div>
              </details>
            </>
          )}
        </div>
      </header>
    </div>
  );
}
