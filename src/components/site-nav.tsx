import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { DISCORD_URL } from "@/lib/site";
import { AmbientDust, ScrollProgress } from "@/components/ambient";
import { CommandPalette } from "@/components/command-palette";
import { AmbientAudio } from "@/components/ambient-audio";
import logoAsset from "@/assets/nightstate-logo.png.asset.json";


function LogoMark({ variant = "nav" }: { variant?: "nav" | "footer" }) {
  // Logo aspect ratio is ~3.57:1 (1827x512). Constrain both height and width
  // so it never overflows the nav on mobile or gets clipped in the footer.
  const cls =
    variant === "footer"
      ? "h-7 sm:h-8 w-auto max-w-[180px] object-contain"
      : "h-6 sm:h-7 w-auto max-w-[140px] sm:max-w-[180px] object-contain";
  return (
    <img
      src={logoAsset.url}
      alt="NIGHTSTATE Season 1"
      className={cls}
      draggable={false}
    />
  );
}

const links = [
  { to: "/info", label: "O serwerze" },
  { to: "/lore", label: "Lore" },
  { to: "/poradnik", label: "Jak zagrać?" },
  { to: "/regulamin", label: "Regulamin" },
  { to: "/panel", label: "Panel" },
] as const;

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  // Close mobile menu on Escape for full keyboard control.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-ink/70 bg-ink/85 backdrop-blur-xl transition-shadow duration-500 ${
        scrolled ? "shadow-[0_8px_30px_-15px_oklch(0_0_0/0.6)]" : ""
      }`}
    >
      <div className="mx-auto flex h-[54px] max-w-[1280px] items-center justify-between px-8 lg:px-12">
        <Link to="/" className="group flex h-8 items-center text-paper transition hover:scale-[1.03]">
          <LogoMark />
        </Link>
        <nav className="hidden items-center gap-8 text-[11px] uppercase leading-none text-paper md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="relative py-2 transition-colors hover:text-primary"
              activeProps={{ className: "text-primary" }}
            >
              {({ isActive }) => (
                <>
                  <span>{l.label}</span>
                  <span
                    className={`pointer-events-none absolute left-0 right-0 -bottom-0.5 h-px origin-left bg-primary transition-transform duration-500 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </>
              )}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <AmbientAudio />
          <button
            type="button"
            onClick={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true }))}
            className="hidden lg:inline-flex items-center gap-2 rounded-md border border-paper/20 bg-card px-3 py-2 text-[10px] uppercase leading-none text-paper/70 transition hover:border-primary hover:text-primary"
            aria-label="Otwórz command palette"
          >
            Szukaj
            <kbd className="rounded border border-paper/25 px-1 py-0.5 text-[8px] tracking-[0.15em]">⌘K</kbd>
          </button>
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noreferrer"
            className="shine hidden sm:inline-flex items-center gap-2 rounded-md bg-paper px-5 py-2.5 text-[10px] uppercase leading-none text-ink hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground hover:shadow-[var(--shadow-ember)]"
          >
            Dołącz do discorda
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden grid h-8 w-8 place-items-center rounded-md border border-paper/30 text-paper"
            aria-label={open ? "Zamknij menu" : "Otwórz menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            <span className="text-lg leading-none" aria-hidden>{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-nav" className="md:hidden border-t border-paper/15 bg-ink/95 backdrop-blur-xl animate-fade-up">
          <nav className="mx-auto flex max-w-[820px] flex-col px-6 py-3">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-3 text-[10px] uppercase text-paper hover:bg-primary/10 hover:text-primary"
                activeProps={{ className: "text-primary" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative bg-card">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-8 py-9 sm:flex-row sm:items-center sm:justify-between lg:px-12">
        <Link to="/" className="flex h-10 items-center text-paper transition hover:scale-[1.03]">
          <LogoMark variant="footer" />
        </Link>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-[9px] uppercase leading-none text-paper">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="hover:text-primary">{l.label}</Link>
          ))}
        </nav>
        <p className="text-[8px] leading-relaxed text-paper/45 sm:max-w-xs sm:text-right">
          © 2026 NIGHTSTATE · Niezwiązany z Rockstar Games.
        </p>
      </div>
    </footer>
  );
}

function PageFade({ children }: { children: React.ReactNode }) {
  // Key on the inner wrapper only so the fade animation replays on route
  // change, while the outer shell (nav/footer/ambient layers) stays mounted
  // and does not flicker. Opacity + mask-image animation = zero layout shift.
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="relative">
      <div
        key={pathname}
        className="animate-page-in"
        onAnimationEnd={(e) => {
          // Free the compositor layer once the transition settles so many
          // navigations in a row don't balloon GPU memory.
          if (e.currentTarget === e.target) {
            e.currentTarget.classList.add("is-settled");
          }
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-[11px] focus:uppercase focus:leading-none focus:text-primary-foreground focus:shadow-[var(--shadow-ember)]"
      >
        Przejdź do treści
      </a>
      <ScrollProgress />
      <AmbientDust />
      <div className="relative z-[3] flex min-h-screen flex-col">
        <SiteNav />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          <PageFade>{children}</PageFade>
        </main>
        <SiteFooter />
      </div>
      <CommandPalette />
    </div>
  );
}

