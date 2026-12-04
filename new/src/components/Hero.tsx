"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { hero, profile } from "@/lib/content";
import { hasWebGL, prefersReducedMotion, sceneState } from "@/lib/sceneState";

gsap.registerPlugin(ScrollTrigger);

const Scene = dynamic(() => import("./three/Scene"), { ssr: false });

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [gl, setGl] = useState<boolean | null>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    setGl(hasWebGL());
    sceneState.reduced = prefersReducedMotion();
  }, []);

  // only render the canvas while the hero is on screen
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = root.current!;
    const reduced = prefersReducedMotion();
    const onMove = (e: PointerEvent) => {
      sceneState.px = (e.clientX / window.innerWidth) * 2 - 1;
      sceneState.py = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const ctx = gsap.context(() => {
      if (reduced) {
        sceneState.intro = 1;
        return;
      }
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.to(sceneState, { intro: 1, duration: 2.6, ease: "power3.out" }, 0)
        .from("[data-hero-line]", { yPercent: 110, duration: 1.4, stagger: 0.12 }, 0.35)
        .from("[data-hero-fade]", { opacity: 0, y: 18, duration: 1.2, stagger: 0.1 }, 0.9);

      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (st) => (sceneState.scroll = st.progress),
      });
      gsap.to("[data-hero-copy]", {
        opacity: 0,
        y: -60,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "32% top", scrub: true },
      });
      gsap.fromTo(
        "[data-hero-end]",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, ease: "none", scrollTrigger: { trigger: el, start: "55% top", end: "80% top", scrub: true } },
      );
    }, el);

    return () => {
      window.removeEventListener("pointermove", onMove);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} id="top" className="relative h-[210vh]" aria-label="Introduction">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="absolute inset-0">
          {gl === true && <Scene active={active} />}
          {gl === false && (
            <div className="absolute inset-0 grid place-items-center md:justify-end md:pr-[12vw]">
              <div className="fallback-orb size-[min(70vw,460px)] rounded-full opacity-80" />
            </div>
          )}
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-void to-transparent" />

        <div data-hero-copy className="relative z-10 mx-auto flex h-full max-w-[1320px] flex-col justify-end px-5 pb-[6vh] sm:px-8 md:justify-center md:pb-0">
          <p data-hero-fade className="eyebrow mb-6">
            {profile.role} · {profile.location}
          </p>
          <h1 className="text-[clamp(52px,9vw,128px)] font-semibold leading-[0.92] tracking-[-0.045em]">
            {hero.headline.map((l) => (
              <span key={l} className="line-mask">
                <span data-hero-line className="chrome-text">
                  {l}
                </span>
              </span>
            ))}
          </h1>
          <p data-hero-fade className="mt-7 max-w-[44ch] text-[clamp(16px,1.4vw,19px)] text-soft">
            {hero.support}
          </p>
          <div data-hero-fade className="pointer-events-auto mt-9 flex flex-wrap gap-3">
            <a href="#work" className="inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-medium text-void transition hover:bg-white">
              {hero.primaryCta}
            </a>
            <a href="#contact" className="inline-flex min-h-12 items-center rounded-full border border-white/25 px-6 font-medium transition hover:border-white">
              {hero.secondaryCta}
            </a>
          </div>
        </div>

        <div data-hero-end className="pointer-events-none absolute inset-x-0 bottom-[10vh] z-10 px-5 text-center opacity-0">
          <p className="eyebrow">Strategy · Creative · Execution</p>
          <p className="mt-3 text-[clamp(24px,3vw,40px)] font-medium tracking-[-0.02em]">One idea, carried through every channel.</p>
        </div>

        <div data-hero-fade className="eyebrow absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block">
          Scroll
        </div>
      </div>
    </section>
  );
}
