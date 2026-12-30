import { useSyncExternalStore } from "react";

export type ThemeChoice = "light" | "dark" | "auto";

const THEME_KEY = "app-d2e33383:theme";
const CHANGED = "app:theme";
const DARK_DEVICE = "(prefers-color-scheme: dark)";

function chosen(): ThemeChoice {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // Storage may be off: the page follows the device.
  }
  return "auto";
}

function apply() {
  const choice = chosen();
  document.documentElement.classList.toggle("dark", choice === "dark" || (choice === "auto" && window.matchMedia(DARK_DEVICE).matches));
}

function subscribe(changed: () => void) {
  const device = window.matchMedia(DARK_DEVICE);
  const onChange = () => { apply(); changed(); };
  device.addEventListener("change", onChange);
  window.addEventListener(CHANGED, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    device.removeEventListener("change", onChange);
    window.removeEventListener(CHANGED, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Light, Dark or Auto, kept on this device. The page's own script applies it before the first paint; every switch on a page agrees. */
export function useTheme() {
  const choice = useSyncExternalStore(subscribe, chosen, () => "auto" as ThemeChoice);

  function choose(next: ThemeChoice) {
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Storage may be off: the choice can't be kept.
    }
    window.dispatchEvent(new Event(CHANGED));
  }

  return { choice, choose };
}
