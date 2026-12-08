import Image from "next/image";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import ContactForm from "@/components/ContactForm";
import SmoothScroll from "@/components/SmoothScroll";
import { about, process, profile, services, testimonials, timeline, tools } from "@/lib/content";

function Head({ eyebrow, title, lede }: { eyebrow: string; title: string; lede?: string }) {
  return (
    <div data-reveal className="max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 text-[clamp(36px,5.2vw,72px)] font-semibold leading-[0.98] tracking-[-0.035em]">{title}</h2>
      {lede && <p className="mt-6 max-w-[56ch] text-[clamp(16px,1.3vw,19px)] text-soft">{lede}</p>}
    </div>
  );
}

const band = "mx-auto max-w-[1320px] px-5 sm:px-8 py-[clamp(80px,12vw,160px)]";

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />

        {/* ABOUT */}
        <section id="about" className="relative border-t border-line">
          <div className={band}>
            <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
              <Head eyebrow="01 · About" title={about.headline} />
              <div data-reveal data-delay="0.1" className="space-y-5 text-[clamp(16px,1.3vw,19px)] text-soft lg:pt-10">
                <p className="text-ink">{about.intro}</p>
                {about.body.map((b) => (
                  <p key={b}>{b}</p>
                ))}
              </div>
            </div>
            <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {about.pillars.map((p, i) => (
                <li key={p.k} data-reveal data-delay={String(i * 0.06)} className="bg-void p-6 sm:p-8">
                  <p className="font-mono text-[12px] text-dim">0{i + 1}</p>
                  <h3 className="mt-6 text-xl font-medium tracking-tight">{p.k}</h3>
                  <p className="mt-2 text-[15px] text-soft">{p.v}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="border-t border-line">
          <div className={band}>
            <Head
              eyebrow="02 · Services"
              title="Eight disciplines, one direction."
              lede="Each service works on its own, and works harder alongside the others. Open any of them to see what it covers."
            />
            <div className="mt-14 border-t border-line">
              {services.map((s) => (
                <details key={s.n} data-reveal className="group border-b border-line">
                  <summary className="flex cursor-pointer list-none items-center gap-5 py-6 sm:gap-10 sm:py-8 [&::-webkit-details-marker]:hidden">
                    <span className="font-mono text-[13px] text-dim">{s.n}</span>
                    <span className="flex-1 text-[clamp(22px,3vw,40px)] font-medium tracking-[-0.025em] transition group-hover:translate-x-1">
                      {s.title}
                    </span>
                    <span className="hidden max-w-[30ch] text-right text-[15px] text-soft lg:block">{s.purpose}</span>
                    <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 text-xl transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <div className="grid gap-5 pb-8 pl-0 sm:pl-[calc(13px*2+40px)] lg:grid-cols-[1fr_auto]">
                    <div>
                      <p className="text-ink lg:hidden">{s.purpose}</p>
                      <p className="mt-2 max-w-[60ch] text-soft lg:mt-0">{s.value}</p>
                    </div>
                    <ul className="flex flex-wrap content-start gap-2">
                      {s.tags.map((t) => (
                        <li key={t} className="rounded-full border border-white/15 px-3 py-1 text-[13px] text-soft">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* WORK */}
        <section id="work" className="border-t border-line bg-panel">
          <div className={band}>
            <Head
              eyebrow="03 · Selected work"
              title="Brands I have helped move."
              lede="Recent projects across advertising, social, web and video. Open a project for the brief, the approach and the outcome."
            />
            <Work />
          </div>
        </section>

        {/* PROCESS */}
        <section id="process" className="border-t border-line">
          <div className={band}>
            <Head eyebrow="04 · Process" title="How an idea becomes a result." />
            <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {process.map((p, i) => (
                <li key={p.n} data-reveal data-delay={String(i * 0.08)} className="relative rounded-2xl border border-line p-6 sm:p-8">
                  <p className="chrome-text text-6xl font-semibold tracking-tighter">{p.n}</p>
                  <h3 className="mt-10 text-2xl font-medium tracking-tight">{p.t}</h3>
                  <p className="mt-3 text-[15px] text-soft">{p.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* TOOLS */}
        <section id="tools" className="border-t border-line">
          <div className={`${band} grid gap-12 lg:grid-cols-[1fr_1.4fr]`}>
            <Head eyebrow="05 · Toolkit" title="The tools behind the work." />
            <ul className="grid grid-cols-2 gap-px self-start overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
              {tools.map((t) => (
                <li key={t.name} data-reveal className="bg-void p-6">
                  <p className="font-mono text-[13px] text-dim">{t.short}</p>
                  <h3 className="mt-8 font-medium leading-tight">{t.name}</h3>
                  <p className="mt-1 text-[14px] text-soft">{t.use}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* JOURNEY */}
        <section id="journey" className="border-t border-line">
          <div className={band}>
            <Head eyebrow="06 · Journey" title="Business first, then craft." />
            <ol className="relative mt-14 border-l border-line pl-8 sm:pl-12">
              {timeline.map((t) => (
                <li key={t.title} data-reveal className="relative pb-12 last:pb-0">
                  <span aria-hidden className="absolute -left-[calc(2rem+5px)] top-2 size-[9px] rounded-full bg-ink sm:-left-[calc(3rem+5px)]" />
                  <p className="font-mono text-[13px] text-soft">{t.year}</p>
                  <h3 className="mt-2 text-2xl font-medium tracking-tight">{t.title}</h3>
                  <p className="text-soft">{t.org}</p>
                  <p className="mt-3 max-w-[60ch] text-[15px] text-dim">{t.note}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials" className="border-t border-line bg-panel">
          <div className={band}>
            <Head eyebrow="07 · Kind words" title="What people say." />
            <div className="mt-14 grid gap-5 md:grid-cols-2">
              {testimonials.map((t) => (
                <figure key={t.name} data-reveal className="flex flex-col justify-between rounded-2xl border border-line bg-void p-6 sm:p-10">
                  <blockquote className="text-[clamp(20px,2vw,26px)] leading-snug tracking-[-0.01em]">“{t.quote}”</blockquote>
                  <figcaption className="mt-10 flex items-center gap-4">
                    <Image src={t.photo} alt="" width={56} height={56} className="size-14 rounded-full object-cover grayscale" />
                    <span>
                      <span className="block font-medium">{t.name}</span>
                      <span className="block text-[15px] text-soft">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="border-t border-line">
          <div className={`${band} grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20`}>
            <div>
              <Head
                eyebrow="08 · Contact"
                title="Let's move your brand."
                lede="Tell me where the business is and where you want it to go. I'll come back with a first plan."
              />
              <dl data-reveal className="mt-12 space-y-6">
                <div>
                  <dt className="eyebrow">Email</dt>
                  <dd className="mt-1 text-xl">
                    <a href={`mailto:${profile.email}`} className="break-all underline decoration-white/25 underline-offset-4 hover:decoration-white">
                      {profile.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow">Phone</dt>
                  <dd className="mt-1 text-xl">
                    <a href={profile.phoneHref} className="underline decoration-white/25 underline-offset-4 hover:decoration-white">
                      {profile.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow">Based in</dt>
                  <dd className="mt-1 text-xl">{profile.location}</dd>
                </div>
              </dl>
            </div>
            <div data-reveal data-delay="0.1">
              <ContactForm />
            </div>
            <div data-reveal data-delay="0.2" className="flex justify-end lg:col-span-2">
              <Image
                src="/images/storyline-layers.png"
                alt="Storyline layers: seven scenes in one scroll, shown as an exploded view of the homepage"
                width={751}
                height={422}
                className="w-full max-w-[460px] rounded-2xl border border-line"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 px-5 py-8 text-[14px] text-dim sm:px-8">
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.role}
          </p>
          <a href="#top" className="hover:text-ink">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
