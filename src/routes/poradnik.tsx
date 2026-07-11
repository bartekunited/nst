import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Ticker, OrnamentDivider } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { DISCORD_URL } from "@/lib/site";
import kneelAsset from "@/assets/card-kneel.png.asset.json";

export const Route = createFileRoute("/poradnik")({
  head: () => ({
    meta: [
      { title: "Poradnik — Jak grać w RedM | NIGHTSTATE" },
      { name: "description", content: "Krok po kroku: jak zainstalować RedM, dołączyć do serwera NIGHTSTATE i zacząć grę na Dzikim Zachodzie." },
      { property: "og:title", content: "Jak zacząć grać w RedM — poradnik NIGHTSTATE" },
      { property: "og:description", content: "Sześć kroków od pustej konsoli do siodła własnego konia w NIGHTSTATE." },
      { property: "og:url", content: "https://nightstate-saloon-showcase.lovable.app/poradnik" },
      { name: "twitter:title", content: "Jak zacząć grać w RedM — poradnik NIGHTSTATE" },
      { name: "twitter:description", content: "Sześć kroków od pustej konsoli do siodła własnego konia w NIGHTSTATE." },
    ],
    links: [{ rel: "canonical", href: "https://nightstate-saloon-showcase.lovable.app/poradnik" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Jak zacząć grać na serwerze RedM NIGHTSTATE",
          description: "Sześć kroków, aby zainstalować RedM i dołączyć do polskiego serwera NIGHTSTATE RP.",
          inLanguage: "pl-PL",
          totalTime: "PT2H",
          step: steps.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.title,
            text: s.desc,
          })),
        }),
      },
    ],
  }),
  component: PoradnikPage,
});

const steps = [
  {
    roman: "I",
    title: "Kup Red Dead Redemption 2 na PC",
    desc: "Potrzebujesz oryginalnej, w pełni aktualnej kopii gry na PC (Steam, Rockstar Launcher lub Epic Games). Uruchom grę przynajmniej raz, aby pobrać wszystkie pliki.",
    tip: "RDR2 wymaga ok. 150 GB miejsca i dobrego procesora.",
  },
  {
    roman: "II",
    title: "Pobierz launcher RedM",
    desc: "Wejdź na oficjalną stronę redm.gg i pobierz instalator RedM. Zainstaluj klienta w wybranym folderze (najlepiej poza Program Files).",
    tip: "Przy pierwszym uruchomieniu RedM pobierze dodatkowe ~5 GB plików.",
  },
  {
    roman: "III",
    title: "Dołącz na nasz Discord",
    desc: "Wejdź na Discord NIGHTSTATE, przeczytaj kanał #zasady i #regulamin. Tam znajdziesz formularz aplikacyjny na whitelistę oraz wymagania techniczne.",
    tip: "Aplikacje rozpatrujemy zwykle w ciągu 24 godzin.",
  },
  {
    roman: "IV",
    title: "Stwórz postać i backstory",
    desc: "Wypełnij formularz: opisz historię, motywację i cechy charakteru swojej postaci. Im bardziej szczegółowo, tym większa szansa na akceptację.",
    tip: "Unikaj klisz w stylu 'były żołnierz, samotny wilk' — postaw na coś własnego.",
  },
  {
    roman: "V",
    title: "Wejdź na serwer",
    desc: "Po akceptacji otrzymasz rolę 'Whitelisted'. Uruchom RedM, w zakładce Servers wpisz NIGHTSTATE lub użyj bezpośredniego connectu z naszego Discorda.",
    tip: "Pierwsze logowanie potrwa dłużej — serwer pobierze paczkę zasobów (~3 GB).",
  },
  {
    roman: "VI",
    title: "Pierwsze kroki w mieście",
    desc: "Po wejściu trafisz do strefy startowej. Porozmawiaj z NPC w urzędzie, wybierz miejsce zamieszkania i ruszaj w teren. Pamiętaj o zasadach RP — każda postać ma swoją historię.",
    tip: "Komenda /me opisuje akcję, /do opisuje stan otoczenia. Używaj ich często.",
  },
];

function PoradnikPage() {
  return (
    <>
      <PageHero
        eyebrow="Poradnik"
        title="Jak zacząć grać w"
        highlight="RedM?"
        lead="Sześć kroków od pustej konsoli do siodła własnego konia w Nightstate."
        image={kneelAsset.url}
        ctas={[{ href: DISCORD_URL, label: "Aplikuj na WL" }]}
      />
      <Ticker label="Krok po kroku" />

      <section className="mx-auto max-w-[1100px] px-6 py-[68px]">
        <ol className="timeline-line space-y-5">
          {steps.map((s, i) => (
            <Reveal key={s.roman} delay={i * 60}>
              <li className="relative card-surface lift frame-corners p-6 sm:p-7">
                <div className="flex items-start gap-5">
                  <span className="wax-seal shrink-0 text-[13px]">{s.roman}</span>
                  <div className="flex-1">
                    <h2 className="text-display text-[15px] uppercase leading-tight text-paper">{s.title}</h2>
                    <p className="mt-2 text-[11px] leading-[1.55] text-paper/80">{s.desc}</p>
                    <p className="mt-3 rounded-md border-l-2 border-primary/60 bg-primary/8 px-3 py-2 text-[10px] uppercase leading-[1.5] tracking-[0.05em] text-primary/90">
                      ★ {s.tip}
                    </p>
                  </div>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>

        <OrnamentDivider>Pomoc</OrnamentDivider>

        <Reveal>
          <div className="rounded-lg border border-primary/30 bg-primary/5 p-8 text-center">
            <h3 className="text-display text-[1.5rem] uppercase leading-none text-primary">Masz pytania?</h3>
            <p className="mx-auto mt-3 max-w-md text-[11px] leading-[1.45] text-paper/80">
              Zespół wsparcia jest dostępny na Discordzie 24/7. Nie wahaj się pytać — każdy kiedyś zaczynał.
            </p>
            <a href={DISCORD_URL} target="_blank" rel="noreferrer" className="shine mt-6 inline-block rounded-md bg-primary px-5 py-2.5 text-[10px] uppercase leading-none text-primary-foreground shadow-[var(--shadow-ember)] hover:-translate-y-0.5">
              Zapytaj na Discord
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
