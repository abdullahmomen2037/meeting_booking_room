import { useT } from "../../lib/i18n/LocalizationProvider";

export function ErrorPage({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const { t } = useT();
  return (
    <main className="not-found">
      <h1>{t("error.title")}</h1>
      <p>{t("error.message")}</p>
      <button type="button" className="ds-btn" onClick={() => onNavigate?.("/")}>{t("notFound.home")}</button>
    </main>
  );
}
