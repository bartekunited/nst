import { useEffect, useRef, useState } from "react";

/** Top scroll progress bar in primary color. */
export function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? Math.min(1, h.scrollTop / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-transparent via-primary to-transparent"
      style={{ transform: `scaleX(${p})`, transition: "transform .15s linear" }}
    />
  );
}

/** Soft drifting dust particles + vignette overlay across the viewport. */
export function AmbientDust({ count = 22 }: { count?: number }) {
  const particles = Array.from({ length: count }).map((_, i) => {
    const left = (i * 37) % 100;
    const size = 1 + ((i * 13) % 5) * 0.5;
    const dur = 18 + ((i * 7) % 16);
    const delay = -((i * 4) % dur);
    const drift = ((i * 11) % 50) - 25;
    return { left, size, dur, delay, drift };
  });
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,oklch(0_0_0/.55)_100%)]" />
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute bottom-[-10px] block rounded-full bg-primary/40 blur-[1px] animate-drift"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
            // expose drift via CSS var for keyframe
            ["--drift" as any]: `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

/** Deprecated: cursor tracking removed to ensure identical rendering regardless of cursor position. */
export function CursorSpotlight() {
  return null;
}

