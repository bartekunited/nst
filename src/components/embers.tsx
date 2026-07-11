import { useEffect, useState } from "react";

export function Embers({ count = 18 }: { count?: number }) {
  const [particles, setParticles] = useState<
    Array<{ i: number; size: number; left: number; duration: number; delay: number; hue: number }>
  >([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: count }).map((_, i) => {
        const size = 2 + Math.random() * 3;
        const left = Math.random() * 100;
        const duration = 14 + Math.random() * 16;
        const delay = -Math.random() * duration;
        const hue = 40 + Math.random() * 30;
        return { i, size, left, duration, delay, hue };
      })
    );
  }, [count]);

  if (particles.length === 0) {
    return <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden />;
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {particles.map((p) => (
        <span
          key={p.i}
          className="animate-drift absolute bottom-0 rounded-full"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            background: `oklch(0.78 0.18 ${p.hue})`,
            boxShadow: `0 0 ${p.size * 4}px oklch(0.7 0.2 ${p.hue} / .8)`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
