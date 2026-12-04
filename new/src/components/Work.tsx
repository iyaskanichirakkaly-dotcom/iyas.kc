"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { projects, workCategories, type Project } from "@/lib/content";

function Plate({ p, big = false }: { p: Project; big?: boolean }) {
  if (p.images[0]) {
    return (
      <Image
        src={p.images[0]}
        alt={`${p.client}: ${p.title}`}
        fill
        sizes={big ? "(min-width: 900px) 800px, 100vw" : "(min-width: 900px) 33vw, 100vw"}
        className="object-cover"
      />
    );
  }
  return (
    <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_30%_20%,#2a2a2d,#111113_65%)]">
      <div className="text-center">
        <div aria-hidden className="mx-auto mb-4 size-14 rounded-full border border-white/20" />
        <p className="eyebrow">Project visuals to be added</p>
      </div>
    </div>
  );
}

export default function Work() {
  const [cat, setCat] = useState<(typeof workCategories)[number]>("All");
  const [open, setOpen] = useState<Project | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const list = cat === "All" ? projects : projects.filter((p) => p.categories.includes(cat));

  const show = (p: Project) => {
    setOpen(p);
    dlg.current?.showModal();
  };

  return (
    <>
      <div role="group" aria-label="Filter work by category" className="mt-10 flex flex-wrap gap-2">
        {workCategories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={`min-h-10 rounded-full border px-4 text-[14px] transition ${
              cat === c ? "border-ink bg-ink text-void" : "border-white/15 text-soft hover:border-white/40 hover:text-ink"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <li key={p.slug}>
            <button type="button" onClick={() => show(p)} className="group block w-full text-left">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line transition duration-500 group-hover:border-white/30">
                <div className="absolute inset-0 transition duration-700 group-hover:scale-[1.03]">
                  <Plate p={p} />
                </div>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-medium tracking-tight">{p.client}</h3>
                <span className="eyebrow shrink-0">View case</span>
              </div>
              <p className="mt-1 text-soft">{p.title}</p>
            </button>
          </li>
        ))}
        {list.length === 0 && <li className="text-soft">Nothing in this category yet.</li>}
      </ul>

      <dialog
        ref={dlg}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dlg.current && dlg.current?.close()}
        className="m-auto w-[min(880px,calc(100vw-24px))] max-h-[calc(100svh-24px)] overflow-y-auto rounded-2xl border border-line bg-panel p-0 text-ink"
        aria-labelledby="case-title"
      >
        {open && (
          <article>
            <div className="relative aspect-[16/8]">
              <Plate p={open} big />
            </div>
            <div className="p-6 sm:p-10">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="eyebrow">{open.categories.join(" · ")}</p>
                  <h3 id="case-title" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                    {open.client}
                  </h3>
                  <p className="mt-1 text-soft">{open.scope}</p>
                </div>
                <button
                  type="button"
                  onClick={() => dlg.current?.close()}
                  className="grid size-11 shrink-0 place-items-center rounded-full border border-white/20 transition hover:border-white"
                  aria-label="Close case study"
                >
                  ✕
                </button>
              </div>
              <dl className="mt-8 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
                {[
                  ["Brief", open.caseStudy.brief],
                  ["Approach", open.caseStudy.approach],
                  ["Outcome", open.caseStudy.outcome],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="eyebrow">{k}</dt>
                    <dd className="mt-2 text-soft">{v}</dd>
                  </div>
                ))}
              </dl>
              {open.caseStudy.deliverables.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {open.caseStudy.deliverables.map((d) => (
                    <li key={d} className="rounded-full border border-white/15 px-3 py-1 text-[14px]">
                      {d}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        )}
      </dialog>
    </>
  );
}
