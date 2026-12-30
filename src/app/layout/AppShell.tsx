// Ported by Studio from the agreed designs' shared parts, at the start of a build.
// The app's one shell: every page with the menu goes inside it, and no page draws the menu or the top bar itself.
// Each menu stays in the part, and at the width, it is drawn in: an entry whose page isn't built yet is left out alone.
// Wire `activePath` and what the parts need through it; its elements and classes are the designs'.
import type { ReactNode } from "react";
import { HeaderPart } from "./HeaderPart";

export function AppShell({ children, onNavigate }: { activePath?: string; children: ReactNode; onNavigate?: (path: string) => void }) {
  return (
    <>
      <HeaderPart onNavigate={onNavigate} />
      {children}
    </>
  );
}
