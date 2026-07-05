import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { FragranceScene } from "@/components/FragranceScene";
import { BoutiqueSections } from "@/components/BoutiqueSections";
import { FooterSections } from "@/components/FooterSections";

export const Route = createFileRoute("/")({
  component: Index,
});

const CHAPTERS = [
  {
    tag: "Ouverture — Note de Tête",
    title: "Citrus Aurore",
    body: "A first breath at dawn. Bergamot dew clinging to orange blossom, sun through a garden of glass.",
    notes: ["Bergamot", "Neroli", "Yuzu", "Pink Pepper"],
  },
  {
    tag: "Cœur — Note de Cœur",
    title: "Rose Éternelle",
    body: "Wander into a field of centifolia roses at twilight. Petals fall like slow confetti of silk.",
    notes: ["Rose de Mai", "Peony", "Jasmine Sambac", "Iris"],
  },
  {
    tag: "Sillage — Note de Fond",
    title: "Ambre Doré",
    body: "Dunes of warm amber cradle the last light. Skin becomes memory, memory becomes perfume.",
    notes: ["Amber", "Benzoin", "Saffron", "Tonka Bean"],
  },
  {
    tag: "L'Ombre — Note Boisée",
    title: "Forêt Mystique",
    body: "Beneath ancient oud and cedar, mist drapes the forest floor. A story told only after nightfall.",
    notes: ["Oud", "Sandalwood", "Vetiver", "Cashmere Wood"],
  },
];

function Index() {
  const scrollRef = useRef(0);
  const [chapter, setChapter] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      scrollRef.current = Math.min(1, Math.max(0, p));
      const idx = Math.min(CHAPTERS.length - 1, Math.floor(scrollRef.current * (CHAPTERS.length + 1)));
      setChapter(idx);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative">
      {/* Fixed 3D world */}
      <div className="fixed inset-0 z-0">
        <FragranceScene scrollProgress={scrollRef} />
        {/* Overall dark wash so the bright dawn scene doesn't wash out the gold text */}
        <div className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(oklch(0.09 0.02 40 / 0.62), oklch(0.09 0.02 40 / 0.62))" }} />
        {/* Vignette to focus the center */}
        <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 35%, transparent 30%, oklch(0.06 0.02 40 / 0.7) 100%)" }} />
      </div>

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-8 py-6 md:px-16">
        <div className="font-display text-2xl tracking-[0.3em] text-gold" style={{ fontFamily: "var(--font-display)" }}>
          YAM-N7
        </div>
        <div className="hidden gap-10 text-xs uppercase tracking-[0.35em] text-gold-soft md:flex" style={{ color: "var(--gold-soft)" }}>
          <a href="#categories" className="hover:opacity-70 transition-opacity">Catégories</a>
          <a href="#new-arrivals" className="hover:opacity-70 transition-opacity">Nouveautés</a>
          <a href="#bestsellers" className="hover:opacity-70 transition-opacity">Best-Sellers</a>
          <a href="#collections" className="hover:opacity-70 transition-opacity">Collections</a>
          <a href="#reviews" className="hover:opacity-70 transition-opacity">Avis</a>
          <a href="#journal" className="hover:opacity-70 transition-opacity">Journal</a>
        </div>
        <button className="text-xs uppercase tracking-[0.35em] text-gold-soft hover:opacity-70 transition-opacity" style={{ color: "var(--gold-soft)" }}>
          Discover
        </button>
      </nav>

      {/* Chapter indicator */}
      <div className="fixed left-8 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-4 md:flex">
        {CHAPTERS.map((c, i) => (
          <div key={c.title} className="flex items-center gap-3">
            <div
              className="h-px transition-all duration-700"
              style={{
                width: chapter === i ? "48px" : "16px",
                backgroundColor: chapter === i ? "var(--gold)" : "var(--gold-soft)",
                opacity: chapter === i ? 1 : 0.4,
              }}
            />
            <span
              className="text-[10px] uppercase tracking-[0.3em] transition-opacity duration-700"
              style={{ color: "var(--gold-soft)", opacity: chapter === i ? 1 : 0.4 }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
          </div>
        ))}
      </div>

      {/* Content layers */}
      <div className="relative z-10">
        {/* Hero opener */}
        <section className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <p className="mb-6 text-[11px] uppercase tracking-[0.5em] animate-shimmer" style={{ color: "var(--gold-soft)" }}>
            Une Maison de Haute Parfumerie
          </p>
          <h1 className="text-6xl font-light leading-[0.95] md:text-[9rem]" style={{ fontFamily: "var(--font-display)" }}>
            <span className="italic text-gradient-gold">YAM-N7</span>
          </h1>
          <p className="mt-6 max-w-md text-sm font-light leading-relaxed md:text-base" style={{ color: "var(--gold-soft)" }}>
            Not a fragrance to wear.
            <br />A world to enter.
          </p>
          <div className="absolute bottom-12 flex flex-col items-center gap-3">
            <span className="text-[10px] uppercase tracking-[0.4em]" style={{ color: "var(--gold-soft)" }}>Scroll to Wander</span>
            <div className="h-16 w-px animate-shimmer" style={{ background: "linear-gradient(to bottom, var(--gold), transparent)" }} />
          </div>
        </section>

        {/* Chapter sections */}
        {CHAPTERS.map((c, i) => (
          <section key={c.title} className="relative flex min-h-screen items-center px-8 py-24 md:px-24">
            <div className={`max-w-xl ${i % 2 === 1 ? "ml-auto text-right" : ""}`}>
              <p className="mb-5 text-[11px] uppercase tracking-[0.45em]" style={{ color: "var(--gold-soft)" }}>
                {c.tag}
              </p>
              <h2 className="text-5xl italic leading-[1] md:text-8xl" style={{ fontFamily: "var(--font-display)" }}>
                <span className="text-gradient-gold">{c.title}</span>
              </h2>
              <p className="mt-8 text-lg font-light leading-relaxed md:text-xl" style={{ color: "var(--gold-soft)" }}>
                {c.body}
              </p>
              <div className={`mt-10 flex flex-wrap gap-3 ${i % 2 === 1 ? "justify-end" : ""}`}>
                {c.notes.map((n) => (
                  <span
                    key={n}
                    className="glass-luxe rounded-full px-5 py-2 text-[11px] uppercase tracking-[0.3em]"
                    style={{ color: "var(--gold-soft)" }}
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>
          </section>
        ))}

        {/* Boutique — categories, arrivals, best-sellers, collections, reviews */}
        <BoutiqueSections />

        {/* Finale hero — bottle reveal */}
        <section id="collection" className="relative flex min-h-[120vh] flex-col items-center justify-center px-6 text-center">
          <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 50%, oklch(0.85 0.14 78 / 0.25), transparent 60%)" }} />
          <p className="mb-8 text-[11px] uppercase tracking-[0.5em] animate-shimmer" style={{ color: "var(--gold-soft)" }}>
            La Signature
          </p>
          <h2 className="text-7xl font-light leading-[0.95] md:text-[11rem]" style={{ fontFamily: "var(--font-display)" }}>
            <span className="italic text-gradient-gold">YAM-N7</span>
          </h2>
          <p className="mt-8 max-w-lg text-base font-light leading-relaxed md:text-lg" style={{ color: "var(--gold-soft)" }}>
            The signature accord. Rose absolute, oud, amber and gilded light —
            captured in hand-blown crystal.
          </p>
          <button
            className="mt-14 rounded-full px-12 py-5 text-[11px] uppercase tracking-[0.5em] transition-all duration-500 hover:scale-105"
            style={{
              background: "var(--gradient-gold)",
              color: "oklch(0.15 0.03 40)",
              boxShadow: "var(--shadow-glow)",
            }}
          >
            Enter the Collection
          </button>
          <p className="mt-24 text-[10px] uppercase tracking-[0.4em]" style={{ color: "var(--gold-soft)", opacity: 0.5 }}>
            YAM-N7 · Paris · MMXXVI
          </p>
        </section>

        {/* Journal, newsletter & footer */}
        <FooterSections />
      </div>
    </div>
  );
}
