import { Contrast, Moon, Sun } from "lucide-react";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { useTheme } from "./useTheme";

const CHOICES = [
  { key: "light", icon: Sun },
  { key: "dark", icon: Moon },
  { key: "auto", icon: Contrast }
] as const;

export function ThemeSwitch() {
  const { choice, choose } = useTheme();
  const { t } = useT();
  return (
    <div className="ds-theme-switch" role="group" aria-label={t("theme.label")}>
      {CHOICES.map(({ key, icon: Icon }) => (
        <button key={key} type="button" title={t(`theme.${key}`)} aria-label={t(`theme.${key}`)} aria-pressed={choice === key} className={choice === key ? "ds-active" : undefined} onClick={() => choose(key)}>
          <Icon aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
