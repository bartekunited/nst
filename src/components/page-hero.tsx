import { Link } from "@tanstack/react-router";

export function Star({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 2l2.39 6.96H21l-5.8 4.22L17.6 20 12 15.77 6.4 20l2.4-6.82L3 8.96h6.61z" />
    </svg>
  );
}

export function Ticker({ label = "Serwer RedM Polska" }: { label?: string }) {
  const items = Array.from({ length: 18 }, () => label);
  return (
    <div className="ticker-strip relative overflow-hidden py-4">
      <div className="flex w-max animate-marquee items-center gap-12 whitespace-nowrap text-[12px] uppercase leading-none text-primary">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="inline-flex items-center gap-10">
            <span>{t}</span>
            <Star className="h-3 w-3" />
          </span>
        ))}
      </div>
    </div>
  );
}


export function OrnamentDivider({ children }: { children?: React.ReactNode }) {
  return (
    <div className="mx-auto my-10 flex max-w-[420px] items-center gap-3 text-primary/80">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/60 to-primary/60" />
      <Star className="h-3 w-3" />
      {children && (
        <span className="text-[9px] uppercase leading-none tracking-[0.35em] text-paper/70">
          {children}
        </span>
      )}
      <Star className="h-3 w-3" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-primary/60 to-primary/60" />
    </div>
  );
}

type CTA = { to?: string; href?: string; label: string; variant?: "primary" | "ghost" };

export function PageHero({
  eyebrow,
  title,
  highlight,
  lead,
  image,
  ctas = [],
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  lead?: string;
  image: string;
  ctas?: CTA[];
}) {
  return (
    <section className="relative min-h-[440px] overflow-hidden border-b border-border/70 md:min-h-[500px] lg:min-h-[560px]">
      <img
        src={image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center animate-slow-zoom"
      />
      <div className="absolute inset-0 hero-reference-shade" />
      <div className="absolute inset-y-0 left-0 w-[58%] bg-gradient-to-r from-paper/22 via-paper/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />

      <div className="relative mx-auto flex min-h-[440px] max-w-[1280px] items-center px-8 py-16 md:min-h-[500px] lg:min-h-[560px] lg:px-12">
        <div className="w-full max-w-[560px] animate-fade-up">
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-md border border-paper/15 bg-background/72 px-3.5 py-2 text-[11px] uppercase leading-none text-paper shadow-[0_8px_24px_oklch(0_0_0/.28)] backdrop-blur-sm">
            <span className="relative grid h-2 w-2 place-items-center">
              <span className="absolute inset-0 animate-glow-pulse rounded-full bg-primary" />
              <span className="relative h-2 w-2 rounded-full bg-primary shadow-[0_0_14px_var(--color-primary)]" />
            </span>
            {eyebrow}
          </div>
          <h1 className="text-display text-[2.4rem] uppercase leading-[1.03] text-paper sm:text-[2.9rem] lg:text-[3.2rem]">
            {title}{" "}
            {highlight && <span className="text-primary">{highlight}</span>}
          </h1>
          {lead && (
            <p className="mt-5 max-w-[500px] text-[13px] leading-[1.5] text-paper/90 lg:text-[14px]">{lead}</p>
          )}
          {ctas.length > 0 && (
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {ctas.map((c, i) => {
                const cls =
                  c.variant === "ghost"
                    ? "inline-flex min-w-[140px] justify-center rounded-md border border-paper/35 bg-background/20 px-5 py-3 text-[11px] uppercase leading-none text-paper backdrop-blur-sm hover:-translate-y-0.5 hover:border-primary hover:text-primary"
                    : "shine inline-flex min-w-[140px] justify-center rounded-md bg-primary px-5 py-3 text-[11px] uppercase leading-none text-primary-foreground shadow-[var(--shadow-ember)] hover:-translate-y-0.5 hover:brightness-105";
                return c.href ? (
                  <a key={i} href={c.href} target="_blank" rel="noreferrer" className={cls}>
                    {c.label}
                  </a>
                ) : (
                  <Link key={i} to={c.to as any} className={cls}>
                    {c.label}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

