import { useAuth } from "../../app/providers/AuthProvider";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { Alert } from "../../shared/ui/Alert";
import { Skeleton } from "../../shared/ui/Skeleton";
import { useCurrentUser, userDisplayName, userInitials } from "./useCurrentUser";

export function ProfilePage() {
  const me = useCurrentUser();
  const { logout } = useAuth();
  const { t } = useT();
  const person = me.data?.data;

  return (
    <main className="ds-page-narrow">
      <div className="ds-page-head"><h1>{t("profile.title")}</h1></div>
      {me.isLoading ? <Skeleton className="skeleton-line-lg" /> : null}
      {me.isError ? <Alert tone="error">{t("profile.failed")}</Alert> : null}
      {person ? (
        <div className="ds-card ds-stack">
          <div className="ds-user">
            <span className="ds-avatar ds-avatar-lg">{userInitials(person)}</span>
            <span className="ds-user-text">
              <b className="ds-user-name">{userDisplayName(person)}</b>
              <span className="ds-user-role">{person.email}</span>
            </span>
          </div>
          <div><button type="button" className="ds-btn ds-btn-secondary" onClick={() => void logout()}>{t("nav.logout")}</button></div>
        </div>
      ) : null}
    </main>
  );
}
