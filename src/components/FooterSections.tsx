import { useEffect, useRef, useState, type ReactNode } from "react";

/* Shared product photograph */
const OUD_IMG = "/Oud.png";

/* ------------------------------------------------------------------ */
/*  Scroll-triggered reveal (same feel as the rest of the site)        */
/* ------------------------------------------------------------------ */
function Reveal({
  children,
  className = "",
  delay = 0,
  y = 40,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : `translateY(${y}px)`,
        filter: shown ? "blur(0)" : "blur(8px)",
        transition: `opacity 1.2s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 1.2s cubic-bezier(0.22,1,0.36,1) ${delay}ms, filter 1.2s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
        willChange: "opacity, transform, filter",
      }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */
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
  { title: "The Art of Layering", tag: "Rituels", hue: 78 },
  { title: "Harvesting Rose de Mai", tag: "Atelier", hue: 20 },
  { title: "Notes of the Nocturne", tag: "Collections", hue: 300 },
  { title: "A Study in Amber", tag: "Matières", hue: 50 },
  { title: "Inside the Flaconnage", tag: "Savoir-Faire", hue: 140 },
  { title: "Scent & Memory", tag: "Confidences", hue: 95 },
];

const SOCIALS = ["Instagram", "Pinterest", "TikTok", "Journal"];

const FOOTER_COLS = [
  { head: "La Maison", links: ["Notre Histoire", "L'Atelier", "Savoir-Faire", "Durabilité"] },
  { head: "Boutique", links: ["Nouveautés", "Best-Sellers", "Coffrets", "Cartes Cadeaux"] },
  { head: "Service", links: ["Contact", "Livraison", "Retours", "FAQ"] },
];

/* ------------------------------------------------------------------ */
/*  Sections                                                           */
/* ------------------------------------------------------------------ */
export function FooterSections() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <>
      {/* ============================ MARQUEE RIBBON ============================ */}
      <div
        className="relative overflow-hidden border-y py-6"
        style={{ borderColor: "oklch(0.85 0.14 78 / 0.18)" }}
      >
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((w, i) => (
            <span
              key={i}
              className="mx-8 text-3xl italic md:text-5xl"
              style={{ fontFamily: "var(--font-display)", color: "oklch(0.85 0.14 78 / 0.55)" }}
            >
              {w}
              <span className="mx-8" style={{ color: "var(--gold)" }}>
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* ============================ LE JOURNAL / SOCIAL ============================ */}
      <section id="journal" className="relative px-8 py-28 md:px-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="mb-5 text-[11px] uppercase tracking-[0.45em]" style={{ color: "var(--gold-soft)" }}>
            Suivez la Maison
          </p>
          <h2 className="text-5xl italic leading-[1] md:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
            <span className="text-gradient-gold">Le Journal</span>
          </h2>
          <p className="mt-5 text-sm font-light" style={{ color: "var(--gold-soft)" }}>
            @yam.n7 — stories, rituals and behind the flacon.
          </p>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-4 md:grid-cols-3">
          {JOURNAL.map((j, i) => (
            <Reveal key={j.title} delay={i * 90}>
              <a
                href="#journal"
                className="group relative flex aspect-square flex-col justify-end overflow-hidden rounded-2xl p-6"
                style={{ boxShadow: "var(--shadow-luxe)", border: "1px solid oklch(0.85 0.14 78 / 0.2)" }}
              >
                {/* photograph */}
                <img
                  src={OUD_IMG}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-125"
                  style={{ objectPosition: `${(i % 3) * 30 + 10}% ${i < 3 ? 30 : 70}%` }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: `linear-gradient(to top, oklch(0.1 0.02 40 / 0.85), transparent 55%), radial-gradient(ellipse at 50% 20%, oklch(0.7 0.16 ${j.hue} / 0.2), transparent 70%)` }}
                />
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "oklch(0.1 0.02 40 / 0.55)" }}
                />
                {/* content slides up on hover */}
                <div className="relative translate-y-3 transition-transform duration-500 group-hover:translate-y-0">
                  <span className="text-[9px] uppercase tracking-[0.35em]" style={{ color: "var(--gold-soft)" }}>
                    {j.tag}
                  </span>
                  <h3 className="mt-1 text-xl italic leading-tight" style={{ fontFamily: "var(--font-display)" }}>
                    {j.title}
                  </h3>
                  <span className="mt-3 inline-block text-[10px] uppercase tracking-[0.3em] opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ color: "var(--gold)" }}>
                    Lire →
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============================ NEWSLETTER ============================ */}
      <section id="newsletter" className="relative px-8 py-28 md:px-24">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse at 50% 50%, oklch(0.85 0.14 78 / 0.14), transparent 65%)" }}
        />
        <Reveal className="glass-luxe relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] px-8 py-16 text-center md:px-16">
          <div className="absolute -left-16 -top-16 h-48 w-48 animate-float-slow rounded-full" style={{ background: "var(--gradient-mist)" }} />
          <p className="mb-5 text-[11px] uppercase tracking-[0.5em] animate-shimmer" style={{ color: "var(--gold-soft)" }}>
            Le Cercle YAM-N7
          </p>
          <h2 className="text-4xl italic leading-[1.05] md:text-6xl" style={{ fontFamily: "var(--font-display)" }}>
            <span className="text-gradient-gold">Rejoignez le Cercle</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-sm font-light leading-relaxed" style={{ color: "var(--gold-soft)" }}>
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
              placeholder="Votre adresse e-mail"
              className="flex-1 rounded-full bg-transparent px-6 py-4 text-sm outline-none transition-all duration-500 focus:animate-glow-pulse"
              style={{
                border: "1px solid oklch(0.85 0.14 78 / 0.3)",
                color: "var(--foreground)",
              }}
            />
            <button
              type="submit"
              className="rounded-full px-9 py-4 text-[11px] uppercase tracking-[0.4em] transition-all duration-500 hover:scale-105"
              style={{
                background: "var(--gradient-gold)",
                color: "oklch(0.15 0.03 40)",
                boxShadow: "var(--shadow-glow)",
              }}
            >
              {sent ? "Merci ✦" : "S'abonner"}
            </button>
          </form>
          <p
            className="mt-4 text-[10px] uppercase tracking-[0.3em] transition-opacity duration-500"
            style={{ color: "var(--gold-soft)", opacity: sent ? 1 : 0.5 }}
          >
            {sent ? "Welcome to the circle." : "No spam — only beauty."}
          </p>
        </Reveal>
      </section>

      {/* ============================ FOOTER ============================ */}
      <footer className="relative px-8 pb-14 pt-20 md:px-24">
        {/* gold divider that draws in */}
        <Reveal className="mx-auto max-w-6xl">
          <div
            className="mb-16 h-px animate-line-draw"
            style={{ background: "linear-gradient(to right, transparent, oklch(0.85 0.14 78 / 0.6), transparent)" }}
          />
        </Reveal>

        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          {/* brand */}
          <Reveal>
            <div
              className="text-3xl tracking-[0.3em] text-gold"
              style={{ fontFamily: "var(--font-display)", color: "var(--gold)" }}
            >
              YAM-N7
            </div>
            <p className="mt-5 max-w-xs text-sm font-light leading-relaxed" style={{ color: "var(--gold-soft)" }}>
              Haute parfumerie composed in Paris. Not a fragrance to wear — a world to enter.
            </p>
            <div className="mt-7 flex gap-3">
              {SOCIALS.map((s, i) => (
                <a
                  key={s}
                  href="#journal"
                  title={s}
                  className="flex h-11 w-11 items-center justify-center rounded-full text-[10px] uppercase tracking-[0.15em] transition-all duration-500 hover:-translate-y-1 hover:animate-glow-pulse"
                  style={{ border: "1px solid oklch(0.85 0.14 78 / 0.3)", color: "var(--gold-soft)", animationDelay: `${i * 120}ms` }}
                >
                  {s[0]}
                </a>
              ))}
            </div>
          </Reveal>

          {/* link columns */}
          {FOOTER_COLS.map((col, ci) => (
            <Reveal key={col.head} delay={(ci + 1) * 100}>
              <h4 className="text-[11px] uppercase tracking-[0.35em]" style={{ color: "var(--gold)" }}>
                {col.head}
              </h4>
              <ul className="mt-6 flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="group relative inline-block text-sm font-light transition-colors duration-300"
                      style={{ color: "var(--gold-soft)" }}
                    >
                      {l}
                      <span
                        className="absolute -bottom-1 left-0 h-px w-0 transition-all duration-500 group-hover:w-full"
                        style={{ background: "var(--gold)" }}
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {/* bottom bar */}
        <Reveal className="mx-auto mt-16 max-w-6xl" delay={200}>
          <div
            className="flex flex-col items-center justify-between gap-4 border-t pt-8 text-[10px] uppercase tracking-[0.3em] md:flex-row"
            style={{ borderColor: "oklch(0.85 0.14 78 / 0.18)", color: "var(--gold-soft)" }}
          >
            <span>© MMXXVI YAM-N7 · Paris</span>
            <div className="flex gap-6">
              <a href="#" className="transition-opacity hover:opacity-70">Confidentialité</a>
              <a href="#" className="transition-opacity hover:opacity-70">Mentions Légales</a>
              <a href="#" className="transition-opacity hover:opacity-70">CGV</a>
            </div>
          </div>
        </Reveal>
      </footer>
    </>
  );
}
