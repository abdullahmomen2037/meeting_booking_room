import "./LoginPage.css";
import { useState } from "react";
import { useAuth } from "../../app/providers/AuthProvider";
import { isLoginConfigured } from "../../lib/blocks/config";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { Alert } from "../../shared/ui/Alert";
import { ThemeSwitch } from "../theme/ThemeSwitch";
import { useSignUpOpen } from "./useSignUpOpen";

export function LoginPage({ returnTo }: { returnTo?: string }) {
  const { login } = useAuth();
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const { t } = useT();
  const configured = isLoginConfigured();
  const signUpOpen = useSignUpOpen();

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
    <main className="rooms-welcome">
      <div className="rooms-welcome-head">
        <span className="rooms-eyebrow">{t("app.name")}</span>
        <h1 className="rooms-welcome-title">{t("auth.welcome")}</h1>
        <p className="rooms-welcome-lead">{t("auth.subtitle")}</p>
      </div>
      <div className="rooms-welcome-body">
        <div className="rooms-welcome-top"><ThemeSwitch /></div>
        <div className="rooms-welcome-form">
          {!configured ? <Alert tone="warn">{t("auth.notConfigured")}</Alert> : null}
          {failed ? <div role="alert"><Alert tone="error">{t("auth.failed")}</Alert></div> : null}
          <button type="button" className="ds-btn ds-btn-lg rooms-welcome-button" disabled={!configured || pending} onClick={signIn}>
            {pending ? t("auth.redirecting") : signUpOpen ? t("auth.continueSignUp") : t("auth.continue")}
          </button>
        </div>
      </div>
    </main>
  );
}
