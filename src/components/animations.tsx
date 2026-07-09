import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";

/* ------------------------------------------------------------------ */
/*  Scroll-triggered reveal with multiple motion presets               */
/* ------------------------------------------------------------------ */
type RevealVariant = "up" | "down" | "left" | "right" | "scale" | "fade";

function variantTransform(variant: RevealVariant, shown: boolean, y: number, x: number) {
  if (shown) return "translate(0, 0) scale(1)";
  switch (variant) {
    case "down":
      return `translateY(-${y}px) scale(1)`;
    case "left":
      return `translateX(-${x}px) scale(1)`;
    case "right":
      return `translateX(${x}px) scale(1)`;
    case "scale":
      return "translateY(0) scale(0.92)";
    case "fade":
      return "translateY(0) scale(1)";
    default:
      return `translateY(${y}px) scale(1)`;
  }
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 48,
  x = 60,
  variant = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  variant?: RevealVariant;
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
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const easing = "cubic-bezier(0.16, 1, 0.3, 1)";

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: variantTransform(variant, shown, y, x),
        filter: shown ? "blur(0)" : "blur(10px)",
        transition: `opacity 1.4s ${easing} ${delay}ms, transform 1.4s ${easing} ${delay}ms, filter 1.4s ${easing} ${delay}ms`,
        willChange: "opacity, transform, filter",
      }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Stagger children on scroll                                         */
/* ------------------------------------------------------------------ */
export function Stagger({
  children,
  className = "",
  stagger = 100,
  variant = "up",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  variant?: RevealVariant;
}) {
  const items = Array.isArray(children) ? children : [children];
  return (
    <div className={className}>
      {items.map((child, i) => (
        <Reveal key={i} delay={i * stagger} variant={variant}>
          {child}
        </Reveal>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Parallax on scroll                                                 */
/* ------------------------------------------------------------------ */
export function Parallax({
  children,
  className = "",
  speed = 0.15,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2 - window.innerHeight / 2;
      el.style.transform = `translateY(${center * speed}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [speed]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Cinematic video frame with ken-burns + glass border                  */
/* ------------------------------------------------------------------ */
export function VideoFrame({
  src,
  className = "",
  poster,
  overlay = "default",
  kenBurns = true,
  rounded = "3xl",
}: {
  src: string;
  className?: string;
  poster?: string;
  overlay?: "default" | "gold" | "dark" | "none";
  kenBurns?: boolean;
  rounded?: "2xl" | "3xl" | "full";
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const play = () => v.play().catch(() => {});
    play();
    v.addEventListener("canplay", play);
    return () => v.removeEventListener("canplay", play);
  }, [src]);

  const overlays: Record<string, string> = {
    default:
      "linear-gradient(to top, oklch(0.205 0 0 / 0.75), oklch(0.205 0 0 / 0.15) 55%, transparent), radial-gradient(ellipse at 50% 30%, oklch(0.86 0.19 166 / 0.12), transparent 70%)",
    gold: "linear-gradient(135deg, oklch(0.86 0.19 166 / 0.15), transparent 50%), linear-gradient(to top, oklch(0.17 0 0 / 0.8), transparent 60%)",
    dark: "linear-gradient(to top, oklch(0.15 0 0 / 0.9), oklch(0.205 0 0 / 0.4) 50%, transparent)",
    none: "transparent",
  };

  const radius = { "2xl": "1rem", "3xl": "1.5rem", full: "9999px" }[rounded];

  return (
    <div
      className={`group relative overflow-hidden ${className}`}
      style={{
        borderRadius: radius,
        border: "1px solid oklch(0.86 0.19 166 / 0.3)",
        boxShadow: "var(--shadow-luxe), 0 0 80px oklch(0.86 0.19 166 / 0.08)",
      }}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        autoPlay
        className={`h-full w-full object-cover ${kenBurns ? "animate-ken-burns" : ""}`}
      />
      {overlay !== "none" && (
        <span
          className="pointer-events-none absolute inset-0 transition-opacity duration-700 group-hover:opacity-80"
          style={{ background: overlays[overlay] }}
        />
      )}
      {/* glass sheen */}
      <span
        className="pointer-events-none absolute left-4 top-3 h-1/3 w-6 rounded-full opacity-30"
        style={{ background: "linear-gradient(to bottom, oklch(1 0 0 / 0.6), transparent)" }}
      />
      {/* shimmer border on hover */}
      <span
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        style={{
          borderRadius: radius,
          boxShadow: "inset 0 0 0 1px oklch(0.86 0.19 166 / 0.5), 0 0 40px oklch(0.86 0.19 166 / 0.25)",
        }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Full-bleed background video with overlay                           */
/* ------------------------------------------------------------------ */
export function VideoBackground({
  src,
  overlay = 0.65,
  className = "",
}: {
  src: string;
  overlay?: number;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const play = () => v.play().catch(() => {});
    play();
    v.addEventListener("canplay", play);
    return () => v.removeEventListener("canplay", play);
  }, [src]);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        autoPlay
        className="h-full w-full object-cover opacity-35 animate-ken-burns-slow scale-110"
      />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(oklch(0.205 0 0 / ${overlay * 0.65}), oklch(0.205 0 0 / ${overlay * 0.5}))`,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at 50% 40%, oklch(0.86 0.19 166 / 0.08) 0%, transparent 55%, oklch(0.17 0 0 / 0.3) 100%)",
        }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Animated section divider                                           */
/* ------------------------------------------------------------------ */
export function SectionDivider({ className = "" }: { className?: string }) {
  return (
    <Reveal variant="scale" className={className}>
      <div className="flex items-center justify-center gap-6 py-4">
        <span className="h-px w-16 animate-line-draw" style={{ background: "linear-gradient(to right, transparent, var(--gold))" }} />
        <span className="text-xs animate-shimmer" style={{ color: "var(--gold)" }}>
          ✦
        </span>
        <span className="h-px w-16 animate-line-draw" style={{ background: "linear-gradient(to left, transparent, var(--gold))", animationDelay: "200ms" } as CSSProperties} />
      </div>
    </Reveal>
  );
}
