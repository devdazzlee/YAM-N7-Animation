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
    tag: "Opening — Top Notes",
    title: "Citrus Dawn",
    body: "A first breath at dawn. Bergamot dew clinging to orange blossom, sun through a garden of glass.",
    notes: ["Bergamot", "Neroli", "Yuzu", "Pink Pepper"],
    video: VIDEOS.spritz,
  },
  {
    tag: "Heart — Heart Notes",
    title: "Eternal Rose",
    body: "Wander into a field of centifolia roses at twilight. Petals fall like slow confetti of silk.",
    notes: ["Rose de Mai", "Peony", "Jasmine Sambac", "Iris"],
    video: VIDEOS.flowers,
  },
  {
    tag: "Trail — Base Notes",
    title: "Golden Amber",
    body: "Dunes of warm amber cradle the last light. Skin becomes memory, memory becomes perfume.",
    notes: ["Amber", "Benzoin", "Saffron", "Tonka Bean"],
    video: VIDEOS.crystal,
  },
  {
    tag: "Shadow — Woody Notes",
    title: "Mystic Forest",
    body: "Beneath ancient oud and cedar, mist drapes the forest floor. A story told only after nightfall.",
    notes: ["Oud", "Sandalwood", "Vetiver", "Cashmere Wood"],
    video: VIDEOS.luxury,
  },
];

const NAV_LINKS = [
  { label: "Categories", id: "categories" },
  { label: "New Arrivals", id: "new-arrivals" },
  { label: "Best Sellers", id: "bestsellers" },
  { label: "Collections", id: "collections" },
  { label: "Reviews", id: "reviews" },
  { label: "Journal", id: "journal" },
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
        <div className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(oklch(0.205 0 0 / 0.35), oklch(0.205 0 0 / 0.35))" }} />
        <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 35%, oklch(0.86 0.19 166 / 0.06) 0%, transparent 55%, oklch(0.17 0 0 / 0.35) 100%)" }} />
      </div>

      {/* Nav */}
      <nav
        className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-8 py-6 transition-all duration-700 md:px-16"
        style={{
          background: navScrolled ? "oklch(0.205 0 0 / 0.9)" : "transparent",
          backdropFilter: navScrolled ? "blur(20px) saturate(140%)" : "none",
          borderBottom: navScrolled ? "1px solid oklch(0.86 0.19 166 / 0.15)" : "1px solid transparent",
          paddingTop: navScrolled ? "1rem" : "1.5rem",
          paddingBottom: navScrolled ? "1rem" : "1.5rem",
        }}
      >
        <div className="font-display text-2xl tracking-[0.3em] text-gold animate-text-glow">
          YAM-N7
        </div>
        <div className="hidden gap-10 font-body text-xs uppercase tracking-[0.35em] md:flex" style={{ color: "var(--gold-soft)" }}>
          {NAV_LINKS.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              className="group relative transition-opacity hover:opacity-100"
              style={{ opacity: 0.75 }}
            >
              {label}
              <span
                className="absolute -bottom-1 left-0 h-px w-0 transition-all duration-500 group-hover:w-full"
                style={{ background: "var(--gold)" }}
              />
            </a>
          ))}
        </div>
        <button
          className="rounded-full px-5 py-2 font-body text-xs uppercase tracking-[0.35em] transition-all duration-500 hover:scale-105 animate-border-shimmer"
          style={{
            color: "var(--gold-soft)",
            border: "1px solid oklch(0.86 0.19 166 / 0.35)",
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
                boxShadow: chapter === i ? "0 0 12px oklch(0.86 0.19 166 / 0.5)" : "none",
              }}
            />
            <span
              className="font-body text-[10px] uppercase tracking-[0.3em] transition-all duration-700"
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
        <section className="section-clear relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
          <VideoBackground src={VIDEOS.hero} overlay={0.5} />
          <div className="relative z-10">
            <Reveal variant="down" delay={200}>
              <p className="mb-6 font-body text-[11px] uppercase tracking-[0.5em] animate-shimmer" style={{ color: "var(--gold-soft)" }}>
                A House of Haute Perfumery
              </p>
            </Reveal>
            <Reveal variant="scale" delay={400}>
              <h1 className="font-display text-6xl font-medium leading-[0.95] md:text-[9rem] animate-text-glow">
                <span className="italic text-gradient-gold">YAM-N7</span>
              </h1>
            </Reveal>
            <Reveal variant="up" delay={700}>
              <p className="mt-6 max-w-md font-body text-sm font-light leading-relaxed md:text-base" style={{ color: "var(--gold-soft)" }}>
                Not a fragrance to wear.
                <br />A world to enter.
              </p>
            </Reveal>
          </div>
          <div className="absolute bottom-12 z-10 flex flex-col items-center gap-3">
            <span className="font-body text-[10px] uppercase tracking-[0.4em] animate-shimmer" style={{ color: "var(--gold-soft)" }}>
              Scroll to Wander
            </span>
            <div className="h-16 w-px animate-scroll-bounce" style={{ background: "linear-gradient(to bottom, var(--gold), transparent)" }} />
          </div>
        </section>

        <SectionDivider />

        {/* Chapter sections */}
        {CHAPTERS.map((c, i) => (
          <section
            key={c.title}
            className="section-clear relative flex min-h-screen items-center px-8 py-24 md:px-24"
          >
            <div className={`grid w-full max-w-7xl mx-auto items-center gap-12 md:gap-16 ${i % 2 === 1 ? "md:grid-cols-[1fr_1.1fr]" : "md:grid-cols-[1.1fr_1fr]"}`}>
              <div className={i % 2 === 1 ? "md:order-2 md:text-right" : ""}>
                <Reveal variant={i % 2 === 0 ? "left" : "right"}>
                  <p className="mb-5 font-body text-[11px] uppercase tracking-[0.45em]" style={{ color: "var(--gold-soft)" }}>
                    {c.tag}
                  </p>
                </Reveal>
                <Reveal variant={i % 2 === 0 ? "left" : "right"} delay={120}>
                  <h2 className="font-display text-5xl italic leading-[1] md:text-8xl">
                    <span className="text-gradient-gold">{c.title}</span>
                  </h2>
                </Reveal>
                <Reveal variant="up" delay={240}>
                  <p className="mt-8 font-body text-lg font-light leading-relaxed md:text-xl" style={{ color: "var(--gold-soft)" }}>
                    {c.body}
                  </p>
                </Reveal>
                <div className={`mt-10 flex flex-wrap gap-3 ${i % 2 === 1 ? "justify-end" : ""}`}>
                  {c.notes.map((n, ni) => (
                    <Reveal key={n} variant="scale" delay={360 + ni * 80}>
                      <span
                        className="glass-luxe inline-block rounded-full px-5 py-2 font-body text-[11px] uppercase tracking-[0.3em] transition-all duration-500 hover:-translate-y-1 hover:animate-glow-pulse"
                        style={{ color: "var(--gold-soft)" }}
                      >
                        {n}
                      </span>
                    </Reveal>
                  ))}
                </div>
              </div>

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
        <section className="section-clear relative flex min-h-[70vh] items-center justify-center overflow-hidden px-8 py-24">
          <VideoBackground src={VIDEOS.spa} overlay={0.58} />
          <Reveal variant="scale" className="relative z-10 mx-auto max-w-3xl text-center">
            <p className="mb-6 font-body text-[11px] uppercase tracking-[0.5em] animate-shimmer" style={{ color: "var(--gold-soft)" }}>
              The Art of the Trail
            </p>
            <h2 className="font-display text-5xl italic leading-[1] md:text-7xl">
              <span className="text-gradient-gold">Where Scent Becomes Story</span>
            </h2>
            <p className="mx-auto mt-8 max-w-lg font-body text-base font-light leading-relaxed md:text-lg" style={{ color: "var(--gold-soft)" }}>
              Each composition unfolds in three movements — a symphony of notes that linger like memory on skin.
            </p>
          </Reveal>
        </section>

        <SectionDivider />

        <BoutiqueSections />

        {/* Finale hero — bottle reveal */}
        <section id="collection" className="section-clear relative flex min-h-[120vh] flex-col items-center justify-center overflow-hidden px-6 text-center">
          <VideoBackground src={VIDEOS.crystal} overlay={0.42} />
          <div className="pointer-events-none absolute inset-0 z-[1]" style={{ background: "radial-gradient(ellipse at 50% 50%, oklch(0.86 0.19 166 / 0.2), transparent 60%)" }} />
          <div className="relative z-10">
            <Reveal variant="down">
              <p className="mb-8 font-body text-[11px] uppercase tracking-[0.5em] animate-shimmer" style={{ color: "var(--gold-soft)" }}>
                The Signature
              </p>
            </Reveal>
            <Reveal variant="scale" delay={150}>
              <h2 className="font-display text-7xl font-medium leading-[0.95] md:text-[11rem] animate-text-glow">
                <span className="italic text-gradient-gold">YAM-N7</span>
              </h2>
            </Reveal>
            <Reveal variant="up" delay={300}>
              <p className="mt-8 max-w-lg font-body text-base font-light leading-relaxed md:text-lg" style={{ color: "var(--gold-soft)" }}>
                The signature accord. Rose absolute, oud, amber and crystalline light —
                captured in hand-blown glass.
              </p>
            </Reveal>
            <Reveal variant="up" delay={450}>
              <button
                className="mt-14 rounded-full px-12 py-5 font-body text-[11px] uppercase tracking-[0.5em] transition-all duration-500 hover:scale-105 hover:animate-glow-pulse"
                style={{
                  background: "var(--gradient-gold)",
                  color: "oklch(0.205 0 0)",
                  boxShadow: "var(--shadow-glow)",
                }}
              >
                Enter the Collection
              </button>
            </Reveal>
            <Reveal variant="fade" delay={600}>
              <p className="mt-24 font-body text-[10px] uppercase tracking-[0.4em]" style={{ color: "var(--gold-soft)", opacity: 0.5 }}>
                YAM-N7 · Paris · 2026
              </p>
            </Reveal>
          </div>
        </section>

        <FooterSections />
      </div>
    </div>
  );
}
