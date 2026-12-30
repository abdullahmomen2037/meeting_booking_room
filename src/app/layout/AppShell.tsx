// Ported by Studio from the agreed designs' shared parts, at the start of a build.
// The app's one shell: every page with the menu goes inside it, and no page draws the menu or the top bar itself.
import type { ReactNode } from "react";
import { HeaderPart } from "./HeaderPart";

export function AppShell({ children, onNavigate, hideHeader = false }: { activePath?: string; children: ReactNode; onNavigate?: (path: string) => void; hideHeader?: boolean }) {
  return (
    <>
      {hideHeader ? null : <HeaderPart onNavigate={onNavigate} />}
      {children}
    </>
  );
}
