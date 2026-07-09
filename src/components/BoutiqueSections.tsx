import { type ReactNode } from "react";
import { Reveal, VideoFrame } from "@/components/animations";
import { VIDEOS } from "@/lib/videos";

const OUD_IMG = "/Oud.png";

const CATEGORIES = [
  { name: "Eau de Parfum", count: "24 Creations", video: VIDEOS.spritz },
  { name: "Pure Extrait", count: "12 Creations", video: VIDEOS.luxury },
  { name: "Gift Sets", count: "08 Sets", video: VIDEOS.crystal },
  { name: "Home Fragrance", count: "16 Creations", video: VIDEOS.spa },
];

const NEW_ARRIVALS = [
  { name: "Honeymoon", note: "Honey · Orange Blossom · Musk", price: "$245", tag: "New", video: VIDEOS.flowers },
  { name: "Black Velvet", note: "Oud · Leather · Saffron", price: "$320", tag: "New", video: VIDEOS.luxury },
  { name: "White Garden", note: "Tuberose · Gardenia · Ylang", price: "$260", tag: "New", video: VIDEOS.flowersAlt },
];

const HOT_SELLING = [
  { name: "Eternal Rose", note: "Rose de Mai · Iris · Peony", price: "$280", sold: 96, video: VIDEOS.flowers },
  { name: "Golden Amber", note: "Amber · Tonka · Benzoin", price: "$295", sold: 88, video: VIDEOS.crystal },
  { name: "Citrus Dawn", note: "Bergamot · Neroli · Yuzu", price: "$230", sold: 82, video: VIDEOS.spritz },
  { name: "Mystic Forest", note: "Oud · Cedar · Vetiver", price: "$340", sold: 79, video: VIDEOS.luxury },
];

const COLLECTION = [
  { name: "The Night", desc: "Nocturnes for the after-dark hours.", video: VIDEOS.luxury },
  { name: "The Gardens", desc: "Florals gathered at first light.", video: VIDEOS.flowers },
  { name: "The Desert", desc: "Warm amber, resins and sun-warmed sand.", video: VIDEOS.crystal },
];

const REVIEWS = [
  {
    name: "Camille Laurent",
    location: "Paris, France",
    text: "Eternal Rose is a memory I can wear. It unfolds for hours and never once feels the same.",
    rating: 5,
  },
  {
    name: "Aiko Tanaka",
    location: "Tokyo, Japan",
    text: "The craftsmanship of the bottle alone is art. Golden Amber is pure warmth on skin.",
    rating: 5,
  },
  {
    name: "Sofia Moretti",
    location: "Milan, Italy",
    text: "I have worn many houses. YAM-N7 is the first that feels composed rather than merely blended.",
    rating: 5,
  },
];

const CARD_OVERLAY =
  "linear-gradient(to top, oklch(0.205 0 0 / 0.95), oklch(0.205 0 0 / 0.5) 50%, transparent), radial-gradient(ellipse at 50% 30%, oklch(0.86 0.19 166 / 0.22), transparent 70%)";

const COLLECTION_OVERLAY =
  "linear-gradient(to top, oklch(0.205 0 0 / 0.92), oklch(0.205 0 0 / 0.15) 60%), radial-gradient(ellipse at 50% 25%, oklch(0.86 0.19 166 / 0.25), transparent 70%)";

const Eyebrow = ({ children }: { children: ReactNode }) => (
  <p className="mb-5 font-body text-[11px] uppercase tracking-[0.45em]" style={{ color: "var(--gold-soft)" }}>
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

export function BoutiqueSections() {
  return (
    <>
      <section id="categories" className="section-clear relative px-8 py-28 md:px-24">
        <Reveal className="mx-auto max-w-3xl text-center" variant="scale">
          <Eyebrow>Explore the House</Eyebrow>
          <h2 className="font-display text-5xl italic leading-[1] md:text-7xl">
            <span className="text-gradient-gold">Categories</span>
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
                    className="h-full w-full object-cover opacity-30 transition-all duration-700 group-hover:scale-110 group-hover:opacity-50"
                  />
                  <div className="absolute inset-0" style={{ background: CARD_OVERLAY }} />
                </div>
                <div
                  className="relative z-10 h-16 w-16 overflow-hidden rounded-full transition-transform duration-700 group-hover:scale-110"
                  style={{ boxShadow: "var(--shadow-glow)", border: "1px solid oklch(0.86 0.19 166 / 0.4)" }}
                >
                  <img src={OUD_IMG} alt="" loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: `${15 + i * 22}% 50%` }} />
                </div>
                <h3 className="relative z-10 font-display text-xl italic">{c.name}</h3>
                <span className="relative z-10 font-body text-[10px] uppercase tracking-[0.35em]" style={{ color: "var(--gold-soft)" }}>
                  {c.count}
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="new-arrivals" className="section-clear relative px-8 py-28 md:px-24">
        <Reveal className="mx-auto max-w-3xl text-center" variant="up">
          <Eyebrow>Freshly Unveiled</Eyebrow>
          <h2 className="font-display text-5xl italic leading-[1] md:text-7xl">
            <span className="text-gradient-gold">New Arrivals</span>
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
                  className="absolute right-4 top-4 z-20 rounded-full px-3 py-1 font-body text-[9px] uppercase tracking-[0.3em] animate-shimmer"
                  style={{ background: "var(--gradient-gold)", color: "oklch(0.205 0 0)" }}
                >
                  {p.tag}
                </span>
                <div className="relative w-full max-w-[9rem] transition-transform duration-700 group-hover:scale-105">
                  <VideoFrame src={p.video} className="aspect-[3/4] w-full" overlay="dark" kenBurns={false} rounded="2xl" />
                </div>
                <h3 className="mt-8 font-display text-2xl italic">{p.name}</h3>
                <p className="mt-3 font-body text-[11px] uppercase tracking-[0.28em]" style={{ color: "var(--gold-soft)" }}>
                  {p.note}
                </p>
                <p className="mt-6 font-body text-lg" style={{ color: "var(--gold)" }}>
                  {p.price}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="bestsellers" className="section-clear relative px-8 py-28 md:px-24">
        <Reveal className="mx-auto max-w-3xl text-center" variant="up">
          <Eyebrow>Most Coveted</Eyebrow>
          <h2 className="font-display text-5xl italic leading-[1] md:text-7xl">
            <span className="text-gradient-gold">Best Sellers</span>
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
                  className="absolute left-4 top-4 z-20 flex items-center gap-1 rounded-full px-3 py-1 font-body text-[9px] uppercase tracking-[0.25em]"
                  style={{ background: "oklch(0.86 0.19 166 / 0.25)", color: "var(--gold-soft)" }}
                >
                  ♦ Hot
                </span>
                <div className="relative w-full max-w-[7rem] transition-transform duration-700 group-hover:scale-105 animate-float-gentle">
                  <VideoFrame src={p.video} className="aspect-[3/4] w-full" overlay="gold" kenBurns rounded="2xl" />
                </div>
                <h3 className="mt-7 font-display text-xl italic">{p.name}</h3>
                <p className="mt-2 font-body text-[10px] uppercase tracking-[0.24em]" style={{ color: "var(--gold-soft)" }}>
                  {p.note}
                </p>
                <div className="mt-5 h-1 w-full overflow-hidden rounded-full" style={{ background: "oklch(0.86 0.19 166 / 0.15)" }}>
                  <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${p.sold}%`, background: "var(--gradient-gold)" }} />
                </div>
                <span className="mt-2 font-body text-[9px] uppercase tracking-[0.3em]" style={{ color: "var(--gold-soft)" }}>
                  {p.sold}% sold this season
                </span>
                <p className="mt-4 font-body text-base" style={{ color: "var(--gold)" }}>
                  {p.price}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="collections" className="section-clear relative px-8 py-28 md:px-24">
        <Reveal className="mx-auto max-w-3xl text-center" variant="scale">
          <Eyebrow>Olfactory Worlds</Eyebrow>
          <h2 className="font-display text-5xl italic leading-[1] md:text-7xl">
            <span className="text-gradient-gold">Our Collections</span>
          </h2>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-6xl gap-6 md:grid-cols-3">
          {COLLECTION.map((c, i) => (
            <Reveal key={c.name} delay={i * 150} variant="up">
              <a
                href="#collection"
                className="group relative flex h-96 flex-col justify-end overflow-hidden rounded-3xl p-8 transition-all duration-500 hover:-translate-y-3"
                style={{ boxShadow: "var(--shadow-luxe)", border: "1px solid oklch(0.86 0.19 166 / 0.2)" }}
              >
                <video
                  src={c.video}
                  muted
                  loop
                  playsInline
                  autoPlay
                  className="absolute inset-0 h-full w-full object-cover opacity-50 transition-transform duration-[1400ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 transition-opacity duration-700 group-hover:opacity-90" style={{ background: COLLECTION_OVERLAY }} />
                <div className="relative translate-y-2 transition-transform duration-500 group-hover:translate-y-0">
                  <h3 className="font-display text-3xl italic">{c.name}</h3>
                  <p className="mt-3 font-body text-sm font-light leading-relaxed" style={{ color: "var(--gold-soft)" }}>
                    {c.desc}
                  </p>
                  <span
                    className="mt-5 inline-block font-body text-[10px] uppercase tracking-[0.35em] opacity-0 transition-all duration-500 group-hover:opacity-100"
                    style={{ color: "var(--gold)" }}
                  >
                    Discover →
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="reviews" className="section-clear relative px-8 py-28 md:px-24">
        <Reveal className="mx-auto max-w-3xl text-center" variant="up">
          <Eyebrow>Whispers</Eyebrow>
          <h2 className="font-display text-5xl italic leading-[1] md:text-7xl">
            <span className="text-gradient-gold">Our Clients</span>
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
                <blockquote className="mt-6 flex-1 font-display text-lg font-light italic leading-relaxed transition-transform duration-500 group-hover:scale-[1.02]">
                  "{r.text}"
                </blockquote>
                <figcaption className="mt-8 border-t pt-5" style={{ borderColor: "oklch(0.86 0.19 166 / 0.2)" }}>
                  <p className="font-body text-sm uppercase tracking-[0.25em]" style={{ color: "var(--gold)" }}>
                    {r.name}
                  </p>
                  <p className="mt-1 font-body text-[10px] uppercase tracking-[0.3em]" style={{ color: "var(--gold-soft)" }}>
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
