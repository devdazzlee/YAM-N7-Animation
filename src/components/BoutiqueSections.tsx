import { type ReactNode } from "react";
import { Reveal, VideoFrame } from "@/components/animations";
import { VIDEOS } from "@/lib/videos";

/* Shared product photograph */
const OUD_IMG = "/Oud.png";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */
const CATEGORIES = [
  { name: "Eau de Parfum", count: "24 Créations", hue: 78, video: VIDEOS.spritz },
  { name: "Extrait Pur", count: "12 Créations", hue: 30, video: VIDEOS.luxury },
  { name: "Les Coffrets", count: "08 Coffrets", hue: 20, video: VIDEOS.crystal },
  { name: "Parfums d'Intérieur", count: "16 Créations", hue: 140, video: VIDEOS.spa },
];

const NEW_ARRIVALS = [
  { name: "Lune de Miel", note: "Honey · Orange Blossom · Musk", price: "€245", hue: 82, tag: "Nouveau", video: VIDEOS.flowers },
  { name: "Velours Noir", note: "Oud · Leather · Saffron", price: "€320", hue: 30, tag: "Nouveau", video: VIDEOS.luxury },
  { name: "Jardin Blanc", note: "Tuberose · Gardenia · Ylang", price: "€260", hue: 140, tag: "Nouveau", video: VIDEOS.flowersAlt },
];

const HOT_SELLING = [
  { name: "Rose Éternelle", note: "Rose de Mai · Iris · Peony", price: "€280", hue: 20, sold: 96, video: VIDEOS.flowers },
  { name: "Ambre Doré", note: "Amber · Tonka · Benzoin", price: "€295", hue: 50, sold: 88, video: VIDEOS.crystal },
  { name: "Citrus Aurore", note: "Bergamot · Neroli · Yuzu", price: "€230", hue: 95, sold: 82, video: VIDEOS.spritz },
  { name: "Forêt Mystique", note: "Oud · Cedar · Vetiver", price: "€340", hue: 150, sold: 79, video: VIDEOS.luxury },
];

const COLLECTION = [
  { name: "La Nuit", desc: "Nocturnes for the after-dark hours.", hue: 300, video: VIDEOS.luxury },
  { name: "Les Jardins", desc: "Florals gathered at first light.", hue: 140, video: VIDEOS.flowers },
  { name: "Le Désert", desc: "Warm amber, resins and gilded sand.", hue: 50, video: VIDEOS.crystal },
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
        <Reveal className="mx-auto max-w-3xl text-center" variant="scale">
          <Eyebrow>Explorez la Maison</Eyebrow>
          <h2 className="text-5xl italic leading-[1] md:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
            <span className="text-gradient-gold">Catégories</span>
          </h2>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-5 md:grid-cols-4">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.name} delay={i * 120} variant={i % 2 === 0 ? "up" : "scale"}>
              <a
                href="#collection"
                className="glass-luxe group relative flex h-64 flex-col items-center justify-end gap-3 overflow-hidden rounded-3xl px-6 pb-6 text-center transition-all duration-500 hover:-translate-y-3"
                style={{ boxShadow: "var(--shadow-luxe)" }}
              >
                <div className="absolute inset-0">
                  <video
                    src={c.video}
                    muted
                    loop
                    playsInline
                    autoPlay
                    className="h-full w-full object-cover opacity-40 transition-all duration-700 group-hover:scale-110 group-hover:opacity-60"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(to top, oklch(0.1 0.02 40 / 0.95), oklch(0.1 0.02 40 / 0.5) 50%, transparent), radial-gradient(ellipse at 50% 30%, oklch(0.7 0.16 ${c.hue} / 0.25), transparent 70%)`,
                    }}
                  />
                </div>
                <div
                  className="relative z-10 h-16 w-16 overflow-hidden rounded-full transition-transform duration-700 group-hover:scale-110"
                  style={{ boxShadow: "var(--shadow-glow)", border: "1px solid oklch(0.85 0.14 78 / 0.4)" }}
                >
                  <img src={OUD_IMG} alt="" loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: `${15 + i * 22}% 50%` }} />
                </div>
                <h3 className="relative z-10 text-xl italic" style={{ fontFamily: "var(--font-display)" }}>
                  {c.name}
                </h3>
                <span className="relative z-10 text-[10px] uppercase tracking-[0.35em]" style={{ color: "var(--gold-soft)" }}>
                  {c.count}
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============================ NEW ARRIVALS ============================ */}
      <section id="new-arrivals" className="relative px-8 py-28 md:px-24">
        <Reveal className="mx-auto max-w-3xl text-center" variant="up">
          <Eyebrow>Fraîchement Dévoilé</Eyebrow>
          <h2 className="text-5xl italic leading-[1] md:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
            <span className="text-gradient-gold">Nouvelles Arrivées</span>
          </h2>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-6xl gap-6 md:grid-cols-3">
          {NEW_ARRIVALS.map((p, i) => (
            <Reveal key={p.name} delay={i * 140} variant="scale">
              <article
                className="glass-luxe group relative flex flex-col items-center overflow-hidden rounded-3xl px-8 pb-8 pt-10 text-center transition-all duration-500 hover:-translate-y-3"
                style={{ boxShadow: "var(--shadow-luxe)" }}
              >
                <span
                  className="absolute right-4 top-4 z-20 rounded-full px-3 py-1 text-[9px] uppercase tracking-[0.3em] animate-shimmer"
                  style={{ background: "var(--gradient-gold)", color: "oklch(0.15 0.03 40)" }}
                >
                  {p.tag}
                </span>
                <div className="relative w-full max-w-[9rem] transition-transform duration-700 group-hover:scale-105">
                  <VideoFrame src={p.video} className="aspect-[3/4] w-full" overlay="dark" kenBurns={false} rounded="2xl" />
                </div>
                <h3 className="mt-8 text-2xl italic" style={{ fontFamily: "var(--font-display)" }}>
                  {p.name}
                </h3>
                <p className="mt-3 text-[11px] uppercase tracking-[0.28em]" style={{ color: "var(--gold-soft)" }}>
                  {p.note}
                </p>
                <p className="mt-6 text-lg" style={{ color: "var(--gold)" }}>
                  {p.price}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============================ HOT SELLING ============================ */}
      <section id="bestsellers" className="relative px-8 py-28 md:px-24">
        <Reveal className="mx-auto max-w-3xl text-center" variant="up">
          <Eyebrow>Les Plus Convoités</Eyebrow>
          <h2 className="text-5xl italic leading-[1] md:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
            <span className="text-gradient-gold">Best-Sellers</span>
          </h2>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-5 md:grid-cols-4">
          {HOT_SELLING.map((p, i) => (
            <Reveal key={p.name} delay={i * 110} variant={i % 2 === 0 ? "left" : "right"}>
              <article
                className="glass-luxe group relative flex flex-col items-center overflow-hidden rounded-3xl px-6 pb-7 pt-9 text-center transition-all duration-500 hover:-translate-y-3"
                style={{ boxShadow: "var(--shadow-luxe)" }}
              >
                <span
                  className="absolute left-4 top-4 z-20 flex items-center gap-1 rounded-full px-3 py-1 text-[9px] uppercase tracking-[0.25em]"
                  style={{ background: "oklch(0.55 0.18 25 / 0.4)", color: "var(--gold-soft)" }}
                >
                  ♦ Hot
                </span>
                <div className="relative w-full max-w-[7rem] transition-transform duration-700 group-hover:scale-105 animate-float-gentle">
                  <VideoFrame src={p.video} className="aspect-[3/4] w-full" overlay="gold" kenBurns rounded="2xl" />
                </div>
                <h3 className="mt-7 text-xl italic" style={{ fontFamily: "var(--font-display)" }}>
                  {p.name}
                </h3>
                <p className="mt-2 text-[10px] uppercase tracking-[0.24em]" style={{ color: "var(--gold-soft)" }}>
                  {p.note}
                </p>
                <div className="mt-5 h-1 w-full overflow-hidden rounded-full" style={{ background: "oklch(0.85 0.14 78 / 0.15)" }}>
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{ width: `${p.sold}%`, background: "var(--gradient-gold)" }}
                  />
                </div>
                <span className="mt-2 text-[9px] uppercase tracking-[0.3em]" style={{ color: "var(--gold-soft)" }}>
                  {p.sold}% sold this season
                </span>
                <p className="mt-4 text-base" style={{ color: "var(--gold)" }}>
                  {p.price}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============================ COLLECTIONS ============================ */}
      <section id="collections" className="relative px-8 py-28 md:px-24">
        <Reveal className="mx-auto max-w-3xl text-center" variant="scale">
          <Eyebrow>Univers Olfactifs</Eyebrow>
          <h2 className="text-5xl italic leading-[1] md:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
            <span className="text-gradient-gold">Nos Collections</span>
          </h2>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-6xl gap-6 md:grid-cols-3">
          {COLLECTION.map((c, i) => (
            <Reveal key={c.name} delay={i * 150} variant="up">
              <a
                href="#collection"
                className="group relative flex h-96 flex-col justify-end overflow-hidden rounded-3xl p-8 transition-all duration-500 hover:-translate-y-3"
                style={{ boxShadow: "var(--shadow-luxe)", border: "1px solid oklch(0.85 0.14 78 / 0.2)" }}
              >
                <video
                  src={c.video}
                  muted
                  loop
                  playsInline
                  autoPlay
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 transition-opacity duration-700 group-hover:opacity-90"
                  style={{
                    background: `linear-gradient(to top, oklch(0.1 0.02 40 / 0.92), oklch(0.1 0.02 40 / 0.15) 60%), radial-gradient(ellipse at 50% 25%, oklch(0.7 0.16 ${c.hue} / 0.28), transparent 70%)`,
                  }}
                />
                <div className="relative translate-y-2 transition-transform duration-500 group-hover:translate-y-0">
                  <h3 className="text-3xl italic" style={{ fontFamily: "var(--font-display)" }}>
                    {c.name}
                  </h3>
                  <p className="mt-3 text-sm font-light leading-relaxed" style={{ color: "var(--gold-soft)" }}>
                    {c.desc}
                  </p>
                  <span
                    className="mt-5 inline-block text-[10px] uppercase tracking-[0.35em] opacity-0 transition-all duration-500 group-hover:opacity-100"
                    style={{ color: "var(--gold)" }}
                  >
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
        <Reveal className="mx-auto max-w-3xl text-center" variant="up">
          <Eyebrow>Confidences</Eyebrow>
          <h2 className="text-5xl italic leading-[1] md:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
            <span className="text-gradient-gold">Nos Clients</span>
          </h2>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-6xl gap-6 md:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 150} variant={i === 1 ? "scale" : "up"}>
              <figure
                className="glass-luxe group flex h-full flex-col rounded-3xl p-8 transition-all duration-500 hover:-translate-y-2 hover:animate-glow-pulse"
                style={{ boxShadow: "var(--shadow-luxe)" }}
              >
                <Stars n={r.rating} />
                <blockquote
                  className="mt-6 flex-1 text-lg font-light italic leading-relaxed transition-transform duration-500 group-hover:scale-[1.02]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  "{r.text}"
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
