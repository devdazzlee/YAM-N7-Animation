import { useEffect, useRef, useState, type ReactNode } from "react";

/* ------------------------------------------------------------------ */
/*  Scroll-triggered reveal — mirrors the site's `reveal` keyframe     */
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

/* Shared product photograph */
const OUD_IMG = "/Oud.png";

/* ------------------------------------------------------------------ */
/*  Product visual — the oud photograph in a gilded glass frame        */
/* ------------------------------------------------------------------ */
function Flacon({ hue, float = false, pos = 50 }: { hue: number; float?: boolean; pos?: number }) {
  return (
    <div
      className={`relative h-44 w-36 overflow-hidden rounded-2xl ${float ? "animate-float-slow" : ""}`}
      style={{
        border: "1px solid oklch(0.85 0.14 78 / 0.35)",
        boxShadow: "var(--shadow-luxe)",
      }}
    >
      <img
        src={OUD_IMG}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover"
        style={{ objectPosition: `${pos}% 50%` }}
      />
      {/* gilded overlay + glass sheen */}
      <span
        className="pointer-events-none absolute inset-0"
        style={{
          background: `linear-gradient(to top, oklch(0.12 0.03 40 / 0.55), transparent 55%), radial-gradient(circle at 50% 25%, oklch(0.85 0.14 ${hue} / 0.18), transparent 70%)`,
        }}
      />
      <span
        className="pointer-events-none absolute left-3 top-2 h-24 w-3 rounded-full opacity-40"
        style={{ background: "linear-gradient(to bottom, oklch(1 0 0 / 0.7), transparent)" }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */
const CATEGORIES = [
  { name: "Eau de Parfum", count: "24 Créations", hue: 78 },
  { name: "Extrait Pur", count: "12 Créations", hue: 30 },
  { name: "Les Coffrets", count: "08 Coffrets", hue: 20 },
  { name: "Parfums d'Intérieur", count: "16 Créations", hue: 140 },
];

const NEW_ARRIVALS = [
  { name: "Lune de Miel", note: "Honey · Orange Blossom · Musk", price: "€245", hue: 82, tag: "Nouveau" },
  { name: "Velours Noir", note: "Oud · Leather · Saffron", price: "€320", hue: 30, tag: "Nouveau" },
  { name: "Jardin Blanc", note: "Tuberose · Gardenia · Ylang", price: "€260", hue: 140, tag: "Nouveau" },
];

const HOT_SELLING = [
  { name: "Rose Éternelle", note: "Rose de Mai · Iris · Peony", price: "€280", hue: 20, sold: 96 },
  { name: "Ambre Doré", note: "Amber · Tonka · Benzoin", price: "€295", hue: 50, sold: 88 },
  { name: "Citrus Aurore", note: "Bergamot · Neroli · Yuzu", price: "€230", hue: 95, sold: 82 },
  { name: "Forêt Mystique", note: "Oud · Cedar · Vetiver", price: "€340", hue: 150, sold: 79 },
];

const COLLECTION = [
  { name: "La Nuit", desc: "Nocturnes for the after-dark hours.", hue: 300 },
  { name: "Les Jardins", desc: "Florals gathered at first light.", hue: 140 },
  { name: "Le Désert", desc: "Warm amber, resins and gilded sand.", hue: 50 },
];

const REVIEWS = [
  {
    name: "Camille Laurent",
    location: "Paris, France",
    text: "Rose Éternelle is a memory I can wear. It unfolds for hours and never once feels the same.",
    rating: 5,
  },
  {
    name: "Aiko Tanaka",
    location: "Tokyo, Japan",
    text: "The craftsmanship of the flacon alone is art. The scent — Ambre Doré — is pure warmth on skin.",
    rating: 5,
  },
  {
    name: "Sofia Moretti",
    location: "Milano, Italia",
    text: "I have worn many houses. YAM-N7 is the first that feels composed rather than merely blended.",
    rating: 5,
  },
];

/* small helpers ---------------------------------------------------- */
const Eyebrow = ({ children }: { children: ReactNode }) => (
  <p className="mb-5 text-[11px] uppercase tracking-[0.45em]" style={{ color: "var(--gold-soft)" }}>
    {children}
  </p>
);

const Stars = ({ n }: { n: number }) => (
  <div className="flex gap-1" style={{ color: "var(--gold)" }}>
    {Array.from({ length: n }).map((_, i) => (
      <span key={i} className="text-sm">
        ★
      </span>
    ))}
  </div>
);

/* ------------------------------------------------------------------ */
/*  The exported block of new sections                                 */
/* ------------------------------------------------------------------ */
export function BoutiqueSections() {
  return (
    <>
      {/* ============================ CATEGORIES ============================ */}
      <section id="categories" className="relative px-8 py-28 md:px-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>Explorez la Maison</Eyebrow>
          <h2 className="text-5xl italic leading-[1] md:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
            <span className="text-gradient-gold">Catégories</span>
          </h2>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-5 md:grid-cols-4">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.name} delay={i * 120}>
              <a
                href="#collection"
                className="glass-luxe group flex h-56 flex-col items-center justify-center gap-4 rounded-3xl px-6 text-center transition-all duration-500 hover:-translate-y-2"
                style={{ boxShadow: "var(--shadow-luxe)" }}
              >
                <div
                  className="h-20 w-20 overflow-hidden rounded-full transition-transform duration-700 group-hover:scale-110"
                  style={{ boxShadow: "var(--shadow-glow)", border: "1px solid oklch(0.85 0.14 78 / 0.4)" }}
                >
                  <img
                    src={OUD_IMG}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: `${15 + i * 22}% 50%` }}
                  />
                </div>
                <h3 className="text-xl italic" style={{ fontFamily: "var(--font-display)" }}>
                  {c.name}
                </h3>
                <span className="text-[10px] uppercase tracking-[0.35em]" style={{ color: "var(--gold-soft)" }}>
                  {c.count}
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============================ NEW ARRIVALS ============================ */}
      <section id="new-arrivals" className="relative px-8 py-28 md:px-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>Fraîchement Dévoilé</Eyebrow>
          <h2 className="text-5xl italic leading-[1] md:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
            <span className="text-gradient-gold">Nouvelles Arrivées</span>
          </h2>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-6xl gap-6 md:grid-cols-3">
          {NEW_ARRIVALS.map((p, i) => (
            <Reveal key={p.name} delay={i * 140}>
              <article
                className="glass-luxe group relative flex flex-col items-center overflow-hidden rounded-3xl px-8 pb-8 pt-10 text-center transition-all duration-500 hover:-translate-y-2"
                style={{ boxShadow: "var(--shadow-luxe)" }}
              >
                <span
                  className="absolute right-4 top-4 rounded-full px-3 py-1 text-[9px] uppercase tracking-[0.3em] animate-shimmer"
                  style={{ background: "var(--gradient-gold)", color: "oklch(0.15 0.03 40)" }}
                >
                  {p.tag}
                </span>
                <div className="transition-transform duration-700 group-hover:scale-105">
                  <Flacon hue={p.hue} pos={20 + i * 30} />
                </div>
                <h3 className="mt-8 text-2xl italic" style={{ fontFamily: "var(--font-display)" }}>
                  {p.name}
                </h3>
                <p className="mt-3 text-[11px] uppercase tracking-[0.28em]" style={{ color: "var(--gold-soft)" }}>
                  {p.note}
                </p>
                <p className="mt-6 text-lg text-gold" style={{ color: "var(--gold)" }}>
                  {p.price}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============================ HOT SELLING ============================ */}
      <section id="bestsellers" className="relative px-8 py-28 md:px-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>Les Plus Convoités</Eyebrow>
          <h2 className="text-5xl italic leading-[1] md:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
            <span className="text-gradient-gold">Best-Sellers</span>
          </h2>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-5 md:grid-cols-4">
          {HOT_SELLING.map((p, i) => (
            <Reveal key={p.name} delay={i * 110}>
              <article
                className="glass-luxe group relative flex flex-col items-center overflow-hidden rounded-3xl px-6 pb-7 pt-9 text-center transition-all duration-500 hover:-translate-y-2"
                style={{ boxShadow: "var(--shadow-luxe)" }}
              >
                <span
                  className="absolute left-4 top-4 flex items-center gap-1 rounded-full px-3 py-1 text-[9px] uppercase tracking-[0.25em]"
                  style={{ background: "oklch(0.55 0.18 25 / 0.4)", color: "var(--gold-soft)" }}
                >
                  ♦ Hot
                </span>
                <div className="transition-transform duration-700 group-hover:scale-105">
                  <Flacon hue={p.hue} float pos={15 + i * 22} />
                </div>
                <h3 className="mt-7 text-xl italic" style={{ fontFamily: "var(--font-display)" }}>
                  {p.name}
                </h3>
                <p className="mt-2 text-[10px] uppercase tracking-[0.24em]" style={{ color: "var(--gold-soft)" }}>
                  {p.note}
                </p>
                {/* popularity meter */}
                <div className="mt-5 h-1 w-full overflow-hidden rounded-full" style={{ background: "oklch(0.85 0.14 78 / 0.15)" }}>
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{ width: `${p.sold}%`, background: "var(--gradient-gold)" }}
                  />
                </div>
                <span className="mt-2 text-[9px] uppercase tracking-[0.3em]" style={{ color: "var(--gold-soft)" }}>
                  {p.sold}% sold this season
                </span>
                <p className="mt-4 text-base text-gold" style={{ color: "var(--gold)" }}>
                  {p.price}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============================ COLLECTIONS ============================ */}
      <section id="collections" className="relative px-8 py-28 md:px-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>Univers Olfactifs</Eyebrow>
          <h2 className="text-5xl italic leading-[1] md:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
            <span className="text-gradient-gold">Nos Collections</span>
          </h2>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-6xl gap-6 md:grid-cols-3">
          {COLLECTION.map((c, i) => (
            <Reveal key={c.name} delay={i * 150}>
              <a
                href="#collection"
                className="group relative flex h-80 flex-col justify-end overflow-hidden rounded-3xl p-8 transition-all duration-500 hover:-translate-y-2"
                style={{ boxShadow: "var(--shadow-luxe)", border: "1px solid oklch(0.85 0.14 78 / 0.2)" }}
              >
                {/* photograph + gilded veil */}
                <img
                  src={OUD_IMG}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                  style={{ objectPosition: `${i * 30}% 50%` }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(to top, oklch(0.1 0.02 40 / 0.92), oklch(0.1 0.02 40 / 0.15) 60%), radial-gradient(ellipse at 50% 25%, oklch(0.7 0.16 ${c.hue} / 0.28), transparent 70%)`,
                  }}
                />
                <div className="relative">
                  <h3 className="text-3xl italic" style={{ fontFamily: "var(--font-display)" }}>
                    {c.name}
                  </h3>
                  <p className="mt-3 text-sm font-light leading-relaxed" style={{ color: "var(--gold-soft)" }}>
                    {c.desc}
                  </p>
                  <span className="mt-5 inline-block text-[10px] uppercase tracking-[0.35em] opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ color: "var(--gold)" }}>
                    Découvrir →
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============================ CUSTOMER REVIEWS ============================ */}
      <section id="reviews" className="relative px-8 py-28 md:px-24">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>Confidences</Eyebrow>
          <h2 className="text-5xl italic leading-[1] md:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
            <span className="text-gradient-gold">Nos Clients</span>
          </h2>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-6xl gap-6 md:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 150}>
              <figure
                className="glass-luxe flex h-full flex-col rounded-3xl p-8"
                style={{ boxShadow: "var(--shadow-luxe)" }}
              >
                <Stars n={r.rating} />
                <blockquote
                  className="mt-6 flex-1 text-lg font-light italic leading-relaxed"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  “{r.text}”
                </blockquote>
                <figcaption className="mt-8 border-t pt-5" style={{ borderColor: "oklch(0.85 0.14 78 / 0.2)" }}>
                  <p className="text-sm uppercase tracking-[0.25em]" style={{ color: "var(--gold)" }}>
                    {r.name}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.3em]" style={{ color: "var(--gold-soft)" }}>
                    {r.location}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
