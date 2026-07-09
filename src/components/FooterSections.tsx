import { useState } from "react";
import { Reveal, VideoBackground } from "@/components/animations";
import { VIDEOS } from "@/lib/videos";

const MARQUEE_WORDS = [
  "Bergamot",
  "Oud",
  "Rose de Mai",
  "Amber",
  "Iris",
  "Saffron",
  "Tonka Bean",
  "Neroli",
  "Vetiver",
  "Jasmine Sambac",
];

const JOURNAL = [
  { title: "The Art of Layering", tag: "Rituals", video: VIDEOS.spritz },
  { title: "Harvesting Rose de Mai", tag: "Atelier", video: VIDEOS.flowers },
  { title: "Notes of the Nocturne", tag: "Collections", video: VIDEOS.luxury },
  { title: "A Study in Amber", tag: "Materials", video: VIDEOS.crystal },
  { title: "Inside the Bottling", tag: "Craft", video: VIDEOS.hero },
  { title: "Scent & Memory", tag: "Stories", video: VIDEOS.flowersAlt },
];

const SOCIALS = ["Instagram", "Pinterest", "TikTok", "Journal"];

const FOOTER_COLS = [
  { head: "The House", links: ["Our Story", "The Atelier", "Craft", "Sustainability"] },
  { head: "Shop", links: ["New Arrivals", "Best Sellers", "Gift Sets", "Gift Cards"] },
  { head: "Support", links: ["Contact", "Shipping", "Returns", "FAQ"] },
];

const JOURNAL_OVERLAY =
  "linear-gradient(to top, oklch(0.205 0 0 / 0.85), transparent 55%), radial-gradient(ellipse at 50% 20%, oklch(0.86 0.19 166 / 0.2), transparent 70%)";

export function FooterSections() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <>
      <div className="section-clear relative overflow-hidden border-y py-6" style={{ borderColor: "oklch(0.86 0.19 166 / 0.18)" }}>
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((w, i) => (
            <span
              key={i}
              className="mx-8 font-display text-3xl italic transition-opacity duration-500 hover:opacity-100 md:text-5xl"
              style={{ color: "oklch(0.86 0.19 166 / 0.55)" }}
            >
              {w}
              <span className="mx-8 animate-shimmer" style={{ color: "var(--gold)" }}>
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      <section id="journal" className="section-clear relative px-8 py-28 md:px-24">
        <Reveal className="mx-auto max-w-3xl text-center" variant="scale">
          <p className="mb-5 font-body text-[11px] uppercase tracking-[0.45em]" style={{ color: "var(--gold-soft)" }}>
            Follow the House
          </p>
          <h2 className="font-display text-5xl italic leading-[1] md:text-7xl">
            <span className="text-gradient-gold">The Journal</span>
          </h2>
          <p className="mt-5 font-body text-sm font-light" style={{ color: "var(--gold-soft)" }}>
            @yam.n7 — stories, rituals and behind the bottle.
          </p>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-4 md:grid-cols-3">
          {JOURNAL.map((j, i) => (
            <Reveal key={j.title} delay={i * 90} variant={i % 3 === 1 ? "scale" : "up"}>
              <a
                href="#journal"
                className="group relative flex aspect-square flex-col justify-end overflow-hidden rounded-2xl p-6 transition-all duration-500 hover:-translate-y-2"
                style={{ boxShadow: "var(--shadow-luxe)", border: "1px solid oklch(0.86 0.19 166 / 0.2)" }}
              >
                <video
                  src={j.video}
                  muted
                  loop
                  playsInline
                  autoPlay
                  className="absolute inset-0 h-full w-full object-cover opacity-45 transition-transform duration-[1400ms] group-hover:scale-125"
                />
                <div className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-80" style={{ background: JOURNAL_OVERLAY }} />
                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "oklch(0.205 0 0 / 0.55)" }} />
                <div className="relative translate-y-3 transition-transform duration-500 group-hover:translate-y-0">
                  <span className="font-body text-[9px] uppercase tracking-[0.35em]" style={{ color: "var(--gold-soft)" }}>
                    {j.tag}
                  </span>
                  <h3 className="mt-1 font-display text-xl italic leading-tight">{j.title}</h3>
                  <span
                    className="mt-3 inline-block font-body text-[10px] uppercase tracking-[0.3em] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ color: "var(--gold)" }}
                  >
                    Read →
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="newsletter" className="section-clear relative overflow-hidden px-8 py-28 md:px-24">
        <VideoBackground src={VIDEOS.spa} overlay={0.72} />
        <Reveal className="glass-luxe relative z-10 mx-auto max-w-3xl overflow-hidden rounded-[2rem] px-8 py-16 text-center md:px-16" variant="scale">
          <div className="absolute -left-16 -top-16 h-48 w-48 animate-float-slow rounded-full" style={{ background: "var(--gradient-mist)" }} />
          <div className="absolute -bottom-12 -right-12 h-40 w-40 animate-spin-slow rounded-full opacity-30" style={{ border: "1px solid oklch(0.86 0.19 166 / 0.2)" }} />
          <p className="mb-5 font-body text-[11px] uppercase tracking-[0.5em] animate-shimmer" style={{ color: "var(--gold-soft)" }}>
            The YAM-N7 Circle
          </p>
          <h2 className="font-display text-4xl italic leading-[1.05] md:text-6xl">
            <span className="text-gradient-gold">Join the Circle</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md font-body text-sm font-light leading-relaxed" style={{ color: "var(--gold-soft)" }}>
            Private previews, atelier stories and an invitation to your first fragrance ritual.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email.trim()) setSent(true);
            }}
            className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 rounded-full bg-transparent px-6 py-4 font-body text-sm outline-none transition-all duration-500 focus:animate-glow-pulse"
              style={{
                border: "1px solid oklch(0.86 0.19 166 / 0.3)",
                color: "var(--foreground)",
              }}
            />
            <button
              type="submit"
              className="rounded-full px-9 py-4 font-body text-[11px] uppercase tracking-[0.4em] transition-all duration-500 hover:scale-105 hover:animate-glow-pulse"
              style={{
                background: "var(--gradient-gold)",
                color: "oklch(0.205 0 0)",
                boxShadow: "var(--shadow-glow)",
              }}
            >
              {sent ? "Thank You ✦" : "Subscribe"}
            </button>
          </form>
          <p className="mt-4 font-body text-[10px] uppercase tracking-[0.3em] transition-opacity duration-500" style={{ color: "var(--gold-soft)", opacity: sent ? 1 : 0.5 }}>
            {sent ? "Welcome to the circle." : "No spam — only beauty."}
          </p>
        </Reveal>
      </section>

      <footer className="section-clear relative px-8 pb-14 pt-20 md:px-24">
        <Reveal className="mx-auto max-w-6xl" variant="scale">
          <div className="mb-16 h-px animate-line-draw" style={{ background: "linear-gradient(to right, transparent, oklch(0.86 0.19 166 / 0.6), transparent)" }} />
        </Reveal>

        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <Reveal variant="left">
            <div className="font-display text-3xl tracking-[0.3em] animate-text-glow" style={{ color: "var(--gold)" }}>
              YAM-N7
            </div>
            <p className="mt-5 max-w-xs font-body text-sm font-light leading-relaxed" style={{ color: "var(--gold-soft)" }}>
              Haute perfumery composed in Paris. Not a fragrance to wear — a world to enter.
            </p>
            <div className="mt-7 flex gap-3">
              {SOCIALS.map((s, i) => (
                <a
                  key={s}
                  href="#journal"
                  title={s}
                  className="flex h-11 w-11 items-center justify-center rounded-full font-body text-[10px] uppercase tracking-[0.15em] transition-all duration-500 hover:-translate-y-1 hover:animate-glow-pulse"
                  style={{ border: "1px solid oklch(0.86 0.19 166 / 0.3)", color: "var(--gold-soft)", animationDelay: `${i * 120}ms` }}
                >
                  {s[0]}
                </a>
              ))}
            </div>
          </Reveal>

          {FOOTER_COLS.map((col, ci) => (
            <Reveal key={col.head} delay={(ci + 1) * 100} variant="up">
              <h4 className="font-body text-[11px] uppercase tracking-[0.35em]" style={{ color: "var(--gold)" }}>
                {col.head}
              </h4>
              <ul className="mt-6 flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="group relative inline-block font-body text-sm font-light transition-colors duration-300" style={{ color: "var(--gold-soft)" }}>
                      {l}
                      <span className="absolute -bottom-1 left-0 h-px w-0 transition-all duration-500 group-hover:w-full" style={{ background: "var(--gold)" }} />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-16 max-w-6xl" delay={200} variant="fade">
          <div
            className="flex flex-col items-center justify-between gap-4 border-t pt-8 font-body text-[10px] uppercase tracking-[0.3em] md:flex-row"
            style={{ borderColor: "oklch(0.86 0.19 166 / 0.18)", color: "var(--gold-soft)" }}
          >
            <span>© 2026 YAM-N7 · Paris</span>
            <div className="flex gap-6">
              <a href="#" className="transition-opacity hover:opacity-70">
                Privacy
              </a>
              <a href="#" className="transition-opacity hover:opacity-70">
                Legal Notice
              </a>
              <a href="#" className="transition-opacity hover:opacity-70">
                Terms of Sale
              </a>
            </div>
          </div>
        </Reveal>
      </footer>
    </>
  );
}
