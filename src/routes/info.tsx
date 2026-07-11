import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Ticker, OrnamentDivider, Star } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { DISCORD_URL } from "@/lib/site";
import swampAsset from "@/assets/card-swamp.png.asset.json";

export const Route = createFileRoute("/info")({
  head: () => ({
    meta: [
      { title: "O serwerze — NIGHTSTATE RP" },
      { name: "description", content: "Poznaj NIGHTSTATE — polski serwer RedM Roleplay. Autorskie skrypty, dojrzała społeczność, klimat Dzikiego Zachodu." },
      { property: "og:title", content: "O serwerze NIGHTSTATE — czym jest nasz serwer RedM RP" },
      { property: "og:description", content: "Autorskie skrypty, whitelista 18+, aktywna administracja i 100+ slotów. Poznaj NIGHTSTATE." },
      { property: "og:url", content: "https://nightstate-saloon-showcase.lovable.app/info" },
      { name: "twitter:title", content: "O serwerze NIGHTSTATE — czym jest nasz serwer RedM RP" },
      { name: "twitter:description", content: "Autorskie skrypty, whitelista 18+, aktywna administracja i 100+ slotów." },
    ],
    links: [{ rel: "canonical", href: "https://nightstate-saloon-showcase.lovable.app/info" }],
  }),
  component: InfoPage,
});

function InfoPage() {
  const features: [string, string][] = [
    ["Autorskie skrypty", "W pełni autorska ekonomia, system frakcji, polowań, hazardu i rzemiosła — wszystko szyte na miarę naszego pogranicza."],
    ["Dojrzałe RP 18+", "Wymagamy ukończonych 18 lat, mikrofonu i znajomości podstaw roleplay. Bez trolli, bez RDM, bez powerplayu."],
    ["Whitelista", "Każdy gracz przechodzi rozmowę kwalifikacyjną, tworzy backstory postaci i poznaje zasady, zanim wjedzie do miasta."],
    ["Aktywna administracja", "Zespół moderatorów online 24/7, regularne wydarzenia fabularne i bieżące wsparcie techniczne."],
    ["Stabilna technologia", "Dedykowany serwer w Polsce, niski ping, zoptymalizowane skrypty — 100+ graczy bez lagów."],
    ["Społeczność", "Discord ponad 12 000 osób, własne radio, transmisje live i cotygodniowe eventy fabularne."],
  ];

  const stats: [string, string][] = [
    ["100+", "Slotów"],
    ["12k", "Członków discord"],
    ["24/7", "Wsparcie"],
    ["1885", "Rok wydarzeń"],
  ];

  return (
    <>
      <PageHero
        eyebrow="O serwerze"
        title="Czym jest"
        highlight="Nightstate?"
        lead="Polski serwer RedM Roleplay osadzony w realiach Dzikiego Zachodu. Głębokie odgrywanie postaci, autorskie skrypty, żywe pogranicze."
        image={swampAsset.url}
        ctas={[
          { href: DISCORD_URL, label: "Dołącz do bandy" },
          { to: "/regulamin", label: "Regulamin", variant: "ghost" },
        ]}
      />
      <Ticker label="Polski Serwer RedM RP" />

      <section className="mx-auto max-w-[1100px] px-6 py-[68px]">
        <Reveal className="mx-auto mb-12 max-w-[560px] text-center">
          <h2 className="text-display text-[2rem] uppercase leading-none text-paper sm:text-[2.35rem]">
            Co nas <span className="text-primary">wyróżnia</span>
          </h2>
        </Reveal>

        <div className="grid gap-[14px] sm:grid-cols-2">
          {features.map(([title, desc], i) => (
            <Reveal key={title} delay={i * 70}>
              <article className="card-surface lift frame-corners h-full p-6">
                <div className="flex items-start gap-3">
                  <span className="wax-seal text-[11px]">{String(i + 1).padStart(2, "0")}</span>
                  <div className="flex-1">
                    <h3 className="text-display text-[15px] uppercase leading-tight text-paper">{title}</h3>
                    <p className="mt-2 text-[11px] leading-[1.55] text-paper/75">{desc}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <OrnamentDivider>Liczby Nightstate</OrnamentDivider>

        <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4">
          {stats.map(([n, l], i) => (
            <Reveal key={l} delay={i * 60}>
              <div className="group bg-card p-5 text-center transition hover:bg-card/60">
                <p className="text-display text-[1.8rem] leading-none text-primary transition group-hover:scale-110">
                  {n}
                </p>
                <p className="mt-2 text-[9px] uppercase leading-none tracking-[0.25em] text-paper/60">{l}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-14 relative overflow-hidden rounded-lg border border-primary/30 bg-primary/5 p-8 text-center">
            <Star className="absolute -right-4 -top-4 h-20 w-20 text-primary/10 animate-float" />
            <Star className="absolute -left-4 -bottom-4 h-14 w-14 text-primary/10 animate-float" />
            <h3 className="text-display text-[1.6rem] uppercase leading-none text-primary">Gotów osiodłać konia?</h3>
            <p className="mx-auto mt-3 max-w-md text-[11px] leading-[1.45] text-paper/80">
              Dołącz na nasz Discord, przeczytaj regulamin i aplikuj na whitelistę.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href={DISCORD_URL} target="_blank" rel="noreferrer" className="shine rounded-md bg-primary px-5 py-2.5 text-[10px] uppercase leading-none text-primary-foreground shadow-[var(--shadow-ember)] hover:-translate-y-0.5">
                Dołącz na Discord
              </a>
              <Link to="/regulamin" className="rounded-md border border-paper/35 bg-background/20 px-5 py-2.5 text-[10px] uppercase leading-none text-paper backdrop-blur-sm hover:-translate-y-0.5 hover:border-primary hover:text-primary">
                Zobacz regulamin
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
