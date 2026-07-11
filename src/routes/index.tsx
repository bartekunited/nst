import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import bannerAsset from "@/assets/nightstate-banner.png.asset.json";
import cardBank from "@/assets/card-bank.png.asset.json";
import cardKneel from "@/assets/card-kneel.png.asset.json";
import cardSwamp from "@/assets/card-swamp.png.asset.json";
import loreBrush from "@/assets/lore-brush.png.asset.json";
import bankWide from "@/assets/bank-wide.png.asset.json";
import { Reveal } from "@/components/reveal";
import { Ticker } from "@/components/page-hero";
import { Embers } from "@/components/embers";
import { Parallax } from "@/components/parallax";
import { ServerStatus } from "@/components/server-status";
import { FactionsMarquee } from "@/components/factions-marquee";
import { DISCORD_URL } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NIGHTSTATE RP — Polski serwer RedM Roleplay" },
      { name: "description", content: "NIGHTSTATE — polski serwer RedM Roleplay. Witaj na dzikim zachodzie i napisz własną historię pogranicza." },
      { property: "og:title", content: "NIGHTSTATE RP — Polski serwer RedM Roleplay" },
      { property: "og:description", content: "Dołącz do NIGHTSTATE — polskiego serwera RedM Roleplay w klimacie Dzikiego Zachodu." },
      { property: "og:url", content: "https://nightstate-saloon-showcase.lovable.app/" },
      { name: "twitter:title", content: "NIGHTSTATE RP — Polski serwer RedM Roleplay" },
      { name: "twitter:description", content: "Dołącz do NIGHTSTATE — polskiego serwera RedM Roleplay w klimacie Dzikiego Zachodu." },
    ],
    links: [{ rel: "canonical", href: "https://nightstate-saloon-showcase.lovable.app/" }],
  }),
  component: Index,
});

function Hero() {
  return (
    <section className="relative min-h-[560px] overflow-hidden border-b border-border/70 md:min-h-[640px] lg:min-h-[720px]">
      <Parallax speed={140} blur={5}>
        <img
          src={bannerAsset.url}
          alt="NIGHTSTATE Season 1"
          className="absolute inset-0 h-full w-full object-cover object-center animate-slow-zoom"
        />
      </Parallax>
      <div className="absolute inset-0 hero-reference-shade" />
      <div className="absolute inset-y-0 left-0 w-[54%] bg-gradient-to-r from-paper/23 via-paper/10 to-transparent" />
      <Parallax speed={-80} blur={0}>
        <Embers count={32} />
      </Parallax>

      <div className="relative mx-auto flex min-h-[560px] max-w-[1280px] items-center px-8 py-16 md:min-h-[640px] lg:min-h-[720px] lg:px-12">
        <div className="w-full max-w-[560px] animate-fade-up">
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-md border border-paper/15 bg-background/72 px-3.5 py-2 text-[11px] uppercase leading-none text-paper shadow-[0_8px_24px_oklch(0_0_0/.28)] backdrop-blur-sm">
            <span className="relative grid h-2 w-2 place-items-center">
              <span className="absolute inset-0 animate-glow-pulse rounded-full bg-primary" />
              <span className="relative h-2 w-2 rounded-full bg-primary shadow-[0_0_14px_var(--color-primary)]" />
            </span>
            Serwer RedM Polska
          </div>
          <h1 className="text-display text-[2.6rem] uppercase leading-[1.02] text-paper sm:text-[3.1rem] lg:text-[3.6rem]">
            Witaj na dzikim <span className="text-primary">zachodzie</span>
          </h1>
          <p className="mt-5 max-w-[470px] text-[13px] leading-[1.5] text-paper/90 lg:text-[14px]">
            NightState to nowy polski serwer na scenie RedM. Wciel się w rewolwerowca,
            szeryfa lub poszukiwacza złota — i pisz historie na pograniczu prawa.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noreferrer"
              className="shine inline-flex min-w-[140px] justify-center rounded-md bg-primary px-5 py-3 text-[11px] uppercase leading-none text-primary-foreground shadow-[var(--shadow-ember)] hover:-translate-y-0.5 hover:brightness-105"
            >
              Dołącz do bandy
            </a>
            <Link
              to="/info"
              className="inline-flex min-w-[140px] justify-center rounded-md border border-paper/35 bg-background/20 px-5 py-3 text-[11px] uppercase leading-none text-paper backdrop-blur-sm hover:-translate-y-0.5 hover:border-primary hover:text-primary"
            >
              Poznaj świat
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}


function PathPicker() {
  const cards: { to: string; title: string; img: string; cta: string; featured?: boolean }[] = [
    { to: "/info", title: "O serwerze", img: cardSwamp.url, cta: "O serwerze" },
    { to: "/regulamin", title: "Regulamin serwera", img: cardBank.url, cta: "Regulamin serwera", featured: true },
    { to: "/poradnik", title: "Jak zagrać?", img: cardKneel.url, cta: "Jak zagrać?" },
  ];

  return (
    <section className="relative bg-background px-8 py-24 lg:px-12 lg:py-28">
      <Reveal className="mx-auto mb-16 max-w-[720px] text-center">
        <h2 className="text-display text-[2.6rem] uppercase leading-none text-paper sm:text-[3.1rem] lg:text-[3.4rem]">
          Wybierz swoją <span className="text-primary">ścieżkę</span>
        </h2>
        <p className="mx-auto mt-5 max-w-[540px] text-[13px] leading-[1.5] text-paper/85 lg:text-[14px]">
          NightState to nowy polski serwer na scenie RedM. Wciel się w rewolwerowca,
          szeryfa lub poszukiwacza złota — i pisz historie na pograniczu prawa.
        </p>
      </Reveal>

      <div className="mx-auto grid max-w-[1280px] gap-6 sm:grid-cols-3 md:gap-7">
        {cards.map((c, idx) => (
          <Reveal key={c.to} delay={idx * 85}>
            <PathCard to={c.to} title={c.title} img={c.img} cta={c.cta} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function PathCard({ to, title, img, cta }: { to: string; title: string; img: string; cta: string }) {
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLAnchorElement | null>(null);
  const armedRef = useRef(false);

  useEffect(() => {
    if (!active) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setActive(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [active]);

  const handlePointerDown = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "touch") return;
    if (!active) {
      e.preventDefault();
      setActive(true);
      armedRef.current = true;
    } else {
      armedRef.current = false;
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (armedRef.current) {
      armedRef.current = false;
      e.preventDefault();
    }
  };

  return (
    <Link
      ref={ref}
      to={to as any}
      aria-label={title}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      data-active={active ? "true" : undefined}
      className="group relative block aspect-[0.72] overflow-hidden rounded-xl bg-card shadow-[0_22px_50px_-28px_oklch(0_0_0/.95)] transition duration-500 hover:-translate-y-2 data-[active=true]:-translate-y-2 hover:shadow-[0_36px_80px_-32px_oklch(0_0_0/.95)] data-[active=true]:shadow-[0_36px_80px_-32px_oklch(0_0_0/.95)]"
    >
      <img
        src={img}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover grayscale saturate-0 brightness-95 transition-[filter,transform] duration-1000 ease-[cubic-bezier(0.16,0.84,0.36,1)] will-change-[filter,transform] group-hover:grayscale-0 group-hover:saturate-100 group-hover:brightness-100 group-hover:scale-[1.06] group-data-[active=true]:grayscale-0 group-data-[active=true]:saturate-100 group-data-[active=true]:brightness-100 group-data-[active=true]:scale-[1.06]"
      />
      <div className="absolute inset-0 path-card-overlay" />
      <div className="absolute inset-0 bg-black/30 transition-opacity duration-700 ease-[cubic-bezier(0.16,0.84,0.36,1)] group-hover:opacity-0 group-data-[active=true]:opacity-0" />
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-data-[active=true]:opacity-100">
        <Embers count={14} />
      </div>
      <div className="absolute inset-x-0 bottom-[42px] flex justify-center">
        <span className="shine rounded-md bg-paper/80 px-6 py-3 text-[11px] uppercase leading-none text-ink transition-all duration-500 group-hover:-translate-y-0.5 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-[var(--shadow-ember)] group-data-[active=true]:-translate-y-0.5 group-data-[active=true]:bg-primary group-data-[active=true]:text-primary-foreground group-data-[active=true]:shadow-[var(--shadow-ember)]">
          {cta}
        </span>
      </div>
    </Link>
  );
}



function LoreTeaser() {
  return (
    <section className="relative overflow-hidden bg-paper text-ink">
      <Parallax speed={90} blur={4}>
        <img
          src={loreBrush.url}
          alt="Pogranicze NIGHTSTATE"
          className="absolute inset-0 h-full w-full object-cover object-left opacity-90 md:object-center"
        />
      </Parallax>
      {/* Mobile scrim: fade bottom to paper so text overlays the graphic cleanly */}
      <div className="absolute inset-0 bg-gradient-to-b from-paper/0 via-paper/55 to-paper/95 md:hidden" />
      {/* Desktop scrim: fade left → right so text sits over the right side of the brush */}
      <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-paper/10 via-paper/45 to-paper/90" />
      <Parallax speed={-50} blur={0}>
        <Embers count={18} />
      </Parallax>

      <div className="relative mx-auto flex min-h-[640px] max-w-[1280px] items-end justify-center px-6 py-12 text-center md:min-h-[520px] md:items-center md:justify-end md:px-12 md:py-16 md:text-right">
        <Reveal delay={120} className="max-w-[560px]">
          <h2 className="text-display text-[2.2rem] uppercase leading-none text-ink sm:text-[2.6rem] md:text-[3rem] lg:text-[3.3rem]">
            Roku Pańskiego <span className="text-primary">1885</span>
          </h2>
          <div className="mt-5 space-y-3 text-[13px] leading-[1.55] text-ink md:mt-7 md:space-y-4 md:ml-auto md:max-w-[560px] lg:text-[14px]">
            <p>
              Upadek Zachodu — rok 1885. Trwająca od kilku lat susza doprowadziła do
              załamania gospodarki, upadku gospodarstw i masowych migracji ludności.
              Najbardziej ucierpiał stan New Austin, gdzie wyschnięte rzeki i brak
              kontroli władz stworzyły idealne warunki dla rozwoju bezprawia.
            </p>
            <p className="hidden sm:block">
              W ciągu kilku miesięcy lokalne władze utraciły kontrolę nad większością
              terytorium. Szeryfowie byli mordowani, posterunki opuszczane, a mieszkańcy
              zmuszeni do samodzielnej walki o przetrwanie.
            </p>
          </div>
          <Link
            to="/lore"
            className="shine mt-7 inline-flex rounded-md bg-primary px-6 py-3 text-[11px] uppercase leading-none text-primary-foreground hover:-translate-y-0.5 hover:brightness-105 md:mt-8 md:border md:border-ink/25"
          >
            Poznaj historię
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function JoinCTA() {
  return (
    <section className="relative min-h-[360px] overflow-hidden md:min-h-[420px]">
      <Parallax speed={120} blur={5}>
        <img src={bankWide.url} alt="Saloon NIGHTSTATE" className="absolute inset-0 h-full w-full object-cover object-center grayscale-[45%] sepia-[18%] animate-slow-zoom" />
      </Parallax>
      <div className="absolute inset-0 bg-background/72" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/55 via-transparent to-background/55" />
      <Parallax speed={-70} blur={0}>
        <Embers count={26} />
      </Parallax>
      <div className="relative mx-auto flex min-h-[360px] max-w-[1280px] flex-col items-center justify-center px-8 py-16 text-center md:min-h-[420px] lg:px-12">
        <Reveal>
          <h2 className="text-display text-[2.6rem] uppercase leading-none text-paper sm:text-[3rem] lg:text-[3.4rem]">
            Dołącz do <span className="text-primary">NIGHTSTATE</span>
          </h2>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noreferrer"
              className="shine rounded-md bg-primary px-7 py-3 text-[11px] uppercase leading-none text-primary-foreground shadow-[var(--shadow-ember)] hover:-translate-y-0.5"
            >
              Dołącz do bandy
            </a>
            <Link
              to="/info"
              className="rounded-md border border-paper/35 bg-background/20 px-7 py-3 text-[11px] uppercase leading-none text-paper backdrop-blur-sm hover:-translate-y-0.5 hover:border-primary hover:text-primary"
            >
              Poznaj świat
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Index() {
  return (
    <>
      <Hero />
      <Ticker />
      {/* <ServerStatus /> – ukryte do momentu uruchomienia serwera */}
      <FactionsMarquee />
      <PathPicker />
      <LoreTeaser />
      <JoinCTA />
    </>
  );
}
