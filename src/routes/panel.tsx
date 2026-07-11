import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, Ticker, OrnamentDivider } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { DISCORD_URL } from "@/lib/site";
import outlawAsset from "@/assets/bank-wide.png.asset.json";

export const Route = createFileRoute("/panel")({
  head: () => ({
    meta: [
      { title: "Panel Gracza — NIGHTSTATE RP" },
      { name: "description", content: "Panel gracza serwera NIGHTSTATE — statystyki postaci, frakcje, ekonomia." },
      { property: "og:title", content: "Panel gracza NIGHTSTATE — statystyki postaci" },
      { property: "og:description", content: "Sprawdź stan konta, historię napadów i przynależność do frakcji swojej postaci na NIGHTSTATE." },
      { property: "og:url", content: "https://nightstate-saloon-showcase.lovable.app/panel" },
      { name: "twitter:title", content: "Panel gracza NIGHTSTATE — statystyki postaci" },
      { name: "twitter:description", content: "Stan konta, historia napadów i frakcje Twojej postaci." },
      { name: "robots", content: "noindex" },
    ],
    links: [{ rel: "canonical", href: "https://nightstate-saloon-showcase.lovable.app/panel" }],
  }),
  component: PanelPage,
});

function PanelPage() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <>
      <PageHero
        eyebrow="Panel Gracza"
        title="Twoje konto w"
        highlight="Nightstate"
        lead="Sprawdź statystyki postaci, stan konta i historię swoich przygód na pograniczu."
        image={outlawAsset.url}
      />
      <Ticker label="Panel Whitelist" />

      <section className="mx-auto max-w-[1100px] px-6 py-[68px]">
        {!loggedIn ? <LoginCard onLogin={() => setLoggedIn(true)} /> : <Dashboard onLogout={() => setLoggedIn(false)} />}
      </section>
    </>
  );
}

function LoginCard({ onLogin }: { onLogin: () => void }) {
  return (
    <Reveal>
      <div className="mx-auto max-w-md card-surface lift frame-corners rounded-lg p-8 text-center">
        <span className="wax-seal mx-auto text-[14px]">WL</span>
        <h2 className="mt-4 text-display text-[1.4rem] uppercase leading-none text-primary">Zaloguj się</h2>
        <p className="mt-3 text-[11px] leading-[1.5] text-paper/75">
          Logowanie odbywa się przez konto Discord powiązane z whitelistą.
        </p>
        <button
          type="button"
          onClick={onLogin}
          className="shine mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-[10px] uppercase leading-none text-primary-foreground shadow-[var(--shadow-ember)] hover:-translate-y-0.5"
        >
          Zaloguj przez Discord
        </button>
        <p className="mt-4 text-[10px] uppercase tracking-[0.15em] text-paper/55">
          Nie masz konta?{" "}
          <a href={DISCORD_URL} target="_blank" rel="noreferrer" className="text-primary hover:underline">
            Dołącz do społeczności
          </a>
        </p>
      </div>
    </Reveal>
  );
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const stats: [string, string][] = [
    ["$ 4 820", "Stan portfela"],
    ["$ 12 300", "Konto w banku"],
    ["Lvl 24", "Poziom postaci"],
    ["87 h", "Czas w grze"],
  ];
  const inventory: [string, string, string][] = [
    ["Schofield Revolver", "Broń krótka", "240 nb."],
    ["Springfield Rifle", "Broń długa", "112 nb."],
    ["Skóra niedźwiedzia", "Towar", "x 3"],
    ["Złoty samorodek", "Cenne", "x 7"],
    ["Konserwa wołowa", "Jedzenie", "x 12"],
  ];
  const activity: [string, string][] = [
    ["Wczoraj 23:14", "Napad na dyliżans pod Valentine zakończony sukcesem."],
    ["Wczoraj 19:02", "Sprzedano 4 skóry jelenia u rzeźnika w Saint Denis."],
    ["2 dni temu", "Awans w bandzie Holloway — ranga: Strzelec."],
    ["3 dni temu", "Ukończono kontrakt łowiecki: 5 wilków w Tall Trees."],
  ];

  return (
    <div className="space-y-7">
      <Reveal>
        <div className="card-surface frame-corners flex flex-wrap items-center justify-between gap-4 p-5">
          <div className="flex items-center gap-4">
            <span className="wax-seal text-[14px]">JD</span>
            <div>
              <p className="text-display text-[15px] uppercase leading-none text-paper">John "Dust" Doe</p>
              <p className="mt-1 text-[9px] uppercase leading-none tracking-[0.25em] text-paper/55">
                Bractwo Holloway · Strzelec · ID #1247
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="rounded-md border border-border bg-background/40 px-4 py-2 text-[10px] uppercase leading-none text-paper transition hover:-translate-y-0.5 hover:border-destructive/60 hover:text-destructive"
          >
            Wyloguj
          </button>
        </div>
      </Reveal>

      <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([n, l], i) => (
          <Reveal key={l} delay={i * 60}>
            <div className="group bg-card p-5 text-center transition hover:bg-card/60">
              <p className="text-display text-[1.5rem] leading-none text-primary transition group-hover:scale-110">{n}</p>
              <p className="mt-2 text-[9px] uppercase leading-none tracking-[0.25em] text-paper/55">{l}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <OrnamentDivider>Postać</OrnamentDivider>

      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal>
          <div className="card-surface frame-corners h-full p-6">
            <h3 className="text-display text-[13px] uppercase leading-none text-primary">Ekwipunek</h3>
            <ul className="mt-4 divide-y divide-border">
              {inventory.map(([name, type, qty]) => (
                <li key={name} className="flex items-center justify-between gap-3 py-2.5 text-[11px]">
                  <div>
                    <p className="text-paper">{name}</p>
                    <p className="text-[9px] uppercase tracking-[0.25em] text-paper/55">{type}</p>
                  </div>
                  <span className="text-display text-[12px] text-primary">{qty}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="card-surface frame-corners h-full p-6">
            <h3 className="text-display text-[13px] uppercase leading-none text-primary">Ostatnia aktywność</h3>
            <ul className="mt-4 space-y-4">
              {activity.map(([when, what]) => (
                <li key={when} className="border-l-2 border-primary/50 pl-4">
                  <p className="text-[9px] uppercase tracking-[0.25em] text-paper/55">{when}</p>
                  <p className="mt-1 text-[11px] leading-[1.5] text-paper">{what}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
