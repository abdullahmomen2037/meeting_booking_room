import "./LoginPage.css";
import { useState } from "react";
import { useAuth } from "../../app/providers/AuthProvider";
import { isLoginConfigured } from "../../lib/blocks/config";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { Alert } from "../../shared/ui/Alert";
import { ThemeSwitch } from "../theme/ThemeSwitch";

export function LoginPage({ returnTo }: { returnTo?: string }) {
  const { login } = useAuth();
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const { t } = useT();
  const configured = isLoginConfigured();

  async function signIn() {
    setFailed(false);
    setPending(true);
    try {
      await login(returnTo);
    } catch (reason) {
      console.error(reason);
      setFailed(true);
      setPending(false);
    }
  }

  return (
    <div className="sign-in">
      <div className="sign-in-about">
        <b className="sign-in-brand">{t("app.name")}</b>
        <h1 className="sign-in-line">{t("auth.welcome")}</h1>
        <p className="sign-in-lead">{t("auth.subtitle")}</p>
      </div>
      <main className="sign-in-main">
        <div className="sign-in-top"><ThemeSwitch /></div>
        <div className="sign-in-form">
          <p className="sign-in-note">{t("auth.note")}</p>
          {!configured ? <Alert tone="warn">{t("auth.notConfigured")}</Alert> : null}
          {failed ? <div role="alert"><Alert tone="error">{t("auth.failed")}</Alert></div> : null}
          <button type="button" className="ds-btn ds-btn-lg sign-in-button" disabled={!configured || pending} onClick={signIn}>
            {pending ? t("auth.redirecting") : t("auth.continue")}
          </button>
        </div>
      </main>
    </div>
  );
}
