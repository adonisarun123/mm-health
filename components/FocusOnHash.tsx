"use client";
import { useEffect } from "react";

/**
 * When the page is opened at (or jumps to) #id, move keyboard and screen-reader focus to the
 * target heading so the form that follows is the next thing reached. The target needs tabIndex={-1}.
 */
export function FocusOnHash({ id }: { id: string }) {
  useEffect(() => {
    const go = () => {
      if (window.location.hash !== `#${id}`) return;
      document.getElementById(id)?.focus({ preventScroll: true });
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, [id]);
  return null;
}
