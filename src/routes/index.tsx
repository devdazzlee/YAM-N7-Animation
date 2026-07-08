import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { FragranceScene } from "@/components/FragranceScene";
import { BoutiqueSections } from "@/components/BoutiqueSections";
import { FooterSections } from "@/components/FooterSections";
import { Reveal, VideoFrame, VideoBackground, SectionDivider, Parallax } from "@/components/animations";
import { VIDEOS } from "@/lib/videos";

export const Route = createFileRoute("/")({
  component: Index,
});

const CHAPTERS = [
  {
    tag: "Ouverture — Note de Tête",
    title: "Citrus Aurore",
    body: "A first breath at dawn. Bergamot dew clinging to orange blossom, sun through a garden of glass.",
    notes: ["Bergamot", "Neroli", "Yuzu", "Pink Pepper"],
    video: VIDEOS.spritz,
  },
  {
    tag: "Cœur — Note de Cœur",
    title: "Rose Éternelle",
    body: "Wander into a field of centifolia roses at twilight. Petals fall like slow confetti of silk.",
    notes: ["Rose de Mai", "Peony", "Jasmine Sambac", "Iris"],
    video: VIDEOS.flowers,
  },
  {
    tag: "Sillage — Note de Fond",
    title: "Ambre Doré",
    body: "Dunes of warm amber cradle the last light. Skin becomes memory, memory becomes perfume.",
    notes: ["Amber", "Benzoin", "Saffron", "Tonka Bean"],
    video: VIDEOS.crystal,
  },
  {
    tag: "L'Ombre — Note Boisée",
    title: "Forêt Mystique",
    body: "Beneath ancient oud and cedar, mist drapes the forest floor. A story told only after nightfall.",
    notes: ["Oud", "Sandalwood", "Vetiver", "Cashmere Wood"],
    video: VIDEOS.luxury,
  },
];

function Index() {
  const scrollRef = useRef(0);
  const [chapter, setChapter] = useState(0);
  const [navScrolled, setNavScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      scrollRef.current = Math.min(1, Math.max(0, p));
      const idx = Math.min(CHAPTERS.length - 1, Math.floor(scrollRef.current * (CHAPTERS.length + 1)));
      setChapter(idx);
      setNavScrolled(window.scrollY > 60);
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
        <div className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(oklch(0.09 0.02 40 / 0.62), oklch(0.09 0.02 40 / 0.62))" }} />
        <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 35%, transparent 30%, oklch(0.06 0.02 40 / 0.7) 100%)" }} />
      </div>

      {/* Nav */}
      <nav
        className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-8 py-6 transition-all duration-700 md:px-16"
        style={{
          background: navScrolled ? "oklch(0.08 0.02 40 / 0.75)" : "transparent",
          backdropFilter: navScrolled ? "blur(20px) saturate(140%)" : "none",
          borderBottom: navScrolled ? "1px solid oklch(0.85 0.14 78 / 0.12)" : "1px solid transparent",
          paddingTop: navScrolled ? "1rem" : "1.5rem",
          paddingBottom: navScrolled ? "1rem" : "1.5rem",
        }}
      >
        <div className="font-display text-2xl tracking-[0.3em] text-gold animate-text-glow" style={{ fontFamily: "var(--font-display)" }}>
          YAM-N7
        </div>
        <div className="hidden gap-10 text-xs uppercase tracking-[0.35em] md:flex" style={{ color: "var(--gold-soft)" }}>
          {["Catégories", "Nouveautés", "Best-Sellers", "Collections", "Avis", "Journal"].map((label, i) => {
            const ids = ["categories", "new-arrivals", "bestsellers", "collections", "reviews", "journal"];
            return (
              <a
                key={label}
                href={`#${ids[i]}`}
                className="group relative transition-opacity hover:opacity-100"
                style={{ opacity: 0.75 }}
              >
                {label}
                <span
                  className="absolute -bottom-1 left-0 h-px w-0 transition-all duration-500 group-hover:w-full"
                  style={{ background: "var(--gold)" }}
                />
              </a>
            );
          })}
        </div>
        <button
          className="rounded-full px-5 py-2 text-xs uppercase tracking-[0.35em] transition-all duration-500 hover:scale-105 animate-border-shimmer"
          style={{
            color: "var(--gold-soft)",
            border: "1px solid oklch(0.85 0.14 78 / 0.35)",
          }}
        >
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
                boxShadow: chapter === i ? "0 0 12px oklch(0.85 0.14 78 / 0.5)" : "none",
              }}
            />
            <span
              className="text-[10px] uppercase tracking-[0.3em] transition-all duration-700"
              style={{ color: "var(--gold-soft)", opacity: chapter === i ? 1 : 0.4, transform: chapter === i ? "scale(1.1)" : "scale(1)" }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
          </div>
        ))}
      </div>

      {/* Content layers */}
      <div className="relative z-10">
        {/* Hero opener */}
        <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
          <VideoBackground src={VIDEOS.hero} overlay={0.55} />
          <div className="relative z-10">
            <Reveal variant="down" delay={200}>
              <p className="mb-6 text-[11px] uppercase tracking-[0.5em] animate-shimmer" style={{ color: "var(--gold-soft)" }}>
                Une Maison de Haute Parfumerie
              </p>
            </Reveal>
            <Reveal variant="scale" delay={400}>
              <h1 className="text-6xl font-light leading-[0.95] md:text-[9rem] animate-text-glow" style={{ fontFamily: "var(--font-display)" }}>
                <span className="italic text-gradient-gold">YAM-N7</span>
              </h1>
            </Reveal>
            <Reveal variant="up" delay={700}>
              <p className="mt-6 max-w-md text-sm font-light leading-relaxed md:text-base" style={{ color: "var(--gold-soft)" }}>
                Not a fragrance to wear.
                <br />A world to enter.
              </p>
            </Reveal>
          </div>
          <div className="absolute bottom-12 z-10 flex flex-col items-center gap-3">
            <span className="text-[10px] uppercase tracking-[0.4em] animate-shimmer" style={{ color: "var(--gold-soft)" }}>
              Scroll to Wander
            </span>
            <div className="h-16 w-px animate-scroll-bounce" style={{ background: "linear-gradient(to bottom, var(--gold), transparent)" }} />
          </div>
        </section>

        <SectionDivider />

        {/* Chapter sections */}
        {CHAPTERS.map((c, i) => (
          <section key={c.title} className="relative flex min-h-screen items-center px-8 py-24 md:px-24">
            <div className={`grid w-full max-w-7xl mx-auto items-center gap-12 md:gap-16 ${i % 2 === 1 ? "md:grid-cols-[1fr_1.1fr]" : "md:grid-cols-[1.1fr_1fr]"}`}>
              {/* Text */}
              <div className={i % 2 === 1 ? "md:order-2 md:text-right" : ""}>
                <Reveal variant={i % 2 === 0 ? "left" : "right"}>
                  <p className="mb-5 text-[11px] uppercase tracking-[0.45em]" style={{ color: "var(--gold-soft)" }}>
                    {c.tag}
                  </p>
                </Reveal>
                <Reveal variant={i % 2 === 0 ? "left" : "right"} delay={120}>
                  <h2 className="text-5xl italic leading-[1] md:text-8xl" style={{ fontFamily: "var(--font-display)" }}>
                    <span className="text-gradient-gold">{c.title}</span>
                  </h2>
                </Reveal>
                <Reveal variant="up" delay={240}>
                  <p className="mt-8 text-lg font-light leading-relaxed md:text-xl" style={{ color: "var(--gold-soft)" }}>
                    {c.body}
                  </p>
                </Reveal>
                <div className={`mt-10 flex flex-wrap gap-3 ${i % 2 === 1 ? "justify-end" : ""}`}>
                  {c.notes.map((n, ni) => (
                    <Reveal key={n} variant="scale" delay={360 + ni * 80}>
                      <span
                        className="glass-luxe inline-block rounded-full px-5 py-2 text-[11px] uppercase tracking-[0.3em] transition-all duration-500 hover:-translate-y-1 hover:animate-glow-pulse"
                        style={{ color: "var(--gold-soft)" }}
                      >
                        {n}
                      </span>
                    </Reveal>
                  ))}
                </div>
              </div>

              {/* Video panel */}
              <div className={i % 2 === 1 ? "md:order-1" : ""}>
                <Parallax speed={i % 2 === 0 ? -0.08 : 0.08}>
                  <Reveal variant={i % 2 === 0 ? "right" : "left"} delay={200}>
                    <VideoFrame
                      src={c.video}
                      className="aspect-[4/5] w-full max-w-md mx-auto animate-float-gentle"
                      overlay="gold"
                    />
                  </Reveal>
                </Parallax>
              </div>
            </div>
          </section>
        ))}

        {/* Cinematic interlude */}
        <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-8 py-24">
          <VideoBackground src={VIDEOS.spa} overlay={0.7} />
          <Reveal variant="scale" className="relative z-10 mx-auto max-w-3xl text-center">
            <p className="mb-6 text-[11px] uppercase tracking-[0.5em] animate-shimmer" style={{ color: "var(--gold-soft)" }}>
              L'Art du Sillage
            </p>
            <h2 className="text-5xl italic leading-[1] md:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
              <span className="text-gradient-gold">Where Scent Becomes Story</span>
            </h2>
            <p className="mx-auto mt-8 max-w-lg text-base font-light leading-relaxed md:text-lg" style={{ color: "var(--gold-soft)" }}>
              Each composition unfolds in three movements — a symphony of notes that linger like memory on skin.
            </p>
          </Reveal>
        </section>

        <SectionDivider />

        {/* Boutique — categories, arrivals, best-sellers, collections, reviews */}
        <BoutiqueSections />

        {/* Finale hero — bottle reveal */}
        <section id="collection" className="relative flex min-h-[120vh] flex-col items-center justify-center overflow-hidden px-6 text-center">
          <VideoBackground src={VIDEOS.crystal} overlay={0.5} />
          <div className="pointer-events-none absolute inset-0 z-[1]" style={{ background: "radial-gradient(ellipse at 50% 50%, oklch(0.85 0.14 78 / 0.25), transparent 60%)" }} />
          <div className="relative z-10">
            <Reveal variant="down">
              <p className="mb-8 text-[11px] uppercase tracking-[0.5em] animate-shimmer" style={{ color: "var(--gold-soft)" }}>
                La Signature
              </p>
            </Reveal>
            <Reveal variant="scale" delay={150}>
              <h2 className="text-7xl font-light leading-[0.95] md:text-[11rem] animate-text-glow" style={{ fontFamily: "var(--font-display)" }}>
                <span className="italic text-gradient-gold">YAM-N7</span>
              </h2>
            </Reveal>
            <Reveal variant="up" delay={300}>
              <p className="mt-8 max-w-lg text-base font-light leading-relaxed md:text-lg" style={{ color: "var(--gold-soft)" }}>
                The signature accord. Rose absolute, oud, amber and gilded light —
                captured in hand-blown crystal.
              </p>
            </Reveal>
            <Reveal variant="up" delay={450}>
              <button
                className="mt-14 rounded-full px-12 py-5 text-[11px] uppercase tracking-[0.5em] transition-all duration-500 hover:scale-105 hover:animate-glow-pulse"
                style={{
                  background: "var(--gradient-gold)",
                  color: "oklch(0.15 0.03 40)",
                  boxShadow: "var(--shadow-glow)",
                }}
              >
                Enter the Collection
              </button>
            </Reveal>
            <Reveal variant="fade" delay={600}>
              <p className="mt-24 text-[10px] uppercase tracking-[0.4em]" style={{ color: "var(--gold-soft)", opacity: 0.5 }}>
                YAM-N7 · Paris · MMXXVI
              </p>
            </Reveal>
          </div>
        </section>

        {/* Journal, newsletter & footer */}
        <FooterSections />
      </div>
    </div>
  );
}
