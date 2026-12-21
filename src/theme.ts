import { flushSync } from "react-dom";
import "./theme-transition.css";

let active: ViewTransition | undefined;

/** Reveal the real next palette through a fixed, tiny pixel mask. */
export function pixelWipe(apply: () => void, animate: boolean) {
  active?.skipTransition();
  const root = document.documentElement;
  const commit = () => flushSync(apply);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!animate || reduced || document.visibilityState !== "visible") {
    commit();
    return;
  }

  if (!document.startViewTransition || !CSS.supports("mask-image", "url('x')")) {
    // Older browsers retain a short palette transition, without a blackout.
    root.classList.add("theme-fallback");
    commit();
    setTimeout(() => root.classList.remove("theme-fallback"), 280);
    return;
  }

  root.classList.add("theme-reveal");
  let transition: ViewTransition;
  try {
    transition = document.startViewTransition(commit);
  } catch {
    root.classList.remove("theme-reveal");
    commit();
    return;
  }
  active = transition;

  // ready may reject when the tab is hidden or a newer transition supersedes it.
  void transition.ready.catch(() => {});
  void transition.finished.catch(() => {}).finally(() => {
    if (active === transition) {
      active = undefined;
      root.classList.remove("theme-reveal");
    }
  });
}
