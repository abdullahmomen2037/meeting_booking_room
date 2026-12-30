import { useEffect, useRef, useState } from "react";
import { useAuth } from "../../app/providers/AuthProvider";
import { completeLogin } from "../../lib/blocks/auth";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { LoadingScreen } from "../../shared/ui/LoadingScreen";

export function CallbackPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { refresh } = useAuth();
  const { t } = useT();
  const [failed, setFailed] = useState(false);
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    void (async () => {
      const result = await completeLogin(window.location.href);
      if (!result.ok) {
        console.error(result.message);
        setFailed(true);
        return;
      }
      // The next page's guard must see the new session, not the signed-out state read on load.
      await void refresh().then(() => onNavigate(result.returnTo));
    })();
  }, [onNavigate, refresh]);

  if (!failed) return <LoadingScreen />;
  return (
    <main className="not-found">
      <h1>{t("auth.failedTitle")}</h1>
      <p>{t("auth.failed")}</p>
      <button type="button" className="ds-btn" onClick={() => onNavigate("/login")}>{t("auth.back")}</button>
    </main>
  );
}
