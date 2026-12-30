import { useEffect, useRef } from "react";

/** A <details> menu that closes on Escape and on a click outside it, and always toggles its own items. */
export function useClosableMenu<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const details = element.querySelectorAll<HTMLDetailsElement>("details.ds-menu");
    const closeAll = () => details.forEach((menu) => (menu.open = false));

    function onPointer(event: Event) {
      const target = event.target as Node;
      details.forEach((menu) => {
        if (!menu.contains(target)) menu.open = false;
      });
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") closeAll();
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  function close() {
    ref.current?.querySelectorAll<HTMLDetailsElement>("details.ds-menu").forEach((menu) => (menu.open = false));
  }

  return { ref, close };
}
