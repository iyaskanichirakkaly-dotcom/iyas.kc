/**
 * Mutable bridge between GSAP (DOM timelines, ScrollTrigger, pointer)
 * and the Three.js render loop. GSAP tweens these numbers; useFrame reads them.
 * Kept outside React state on purpose: no re-renders at 60fps.
 */
export const sceneState = {
  /** 0 → 1 opening sequence progress */
  intro: 0,
  /** 0 → 1 hero scroll progress (camera flight through the installation) */
  scroll: 0,
  /** normalised pointer, -1 … 1 */
  px: 0,
  py: 0,
  reduced: false,
  /** set true after the first rendered frame */
  ready: false,
};

export function hasWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
