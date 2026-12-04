"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/content";

const links = [
  { h: "#about", t: "About" },
  { h: "#services", t: "Services" },
  { h: "#work", t: "Work" },
  { h: "#journey", t: "Journey" },
  { h: "#contact", t: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid || open ? "border-b border-line bg-void/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3 font-medium tracking-tight">
          <span aria-hidden className="block size-5 rounded-full border-[3px] border-ink" />
          {profile.name}
        </a>
        <ul className="hidden items-center gap-8 text-[15px] text-soft md:flex">
          {links.map((l) => (
            <li key={l.h}>
              <a href={l.h} className="transition hover:text-ink">
                {l.t}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="hidden min-h-10 items-center rounded-full border border-white/25 px-5 text-[15px] transition hover:border-white md:inline-flex">
          Start a project
        </a>
        <button
          type="button"
          className="-mr-2 grid size-11 place-items-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="relative block h-3 w-6">
            <span className={`absolute left-0 block h-px w-6 bg-ink transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 block h-px w-6 bg-ink transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="space-y-1 border-t border-line px-5 pb-6 pt-3 md:hidden">
          {links.map((l) => (
            <li key={l.h}>
              <a href={l.h} onClick={() => setOpen(false)} className="block py-3 text-2xl font-medium tracking-tight">
                {l.t}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
