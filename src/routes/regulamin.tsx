import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { PageHero, Ticker, OrnamentDivider } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import bankAsset from "@/assets/bank-wide.png.asset.json";

export const Route = createFileRoute("/regulamin")({
  head: () => ({
    meta: [
      { title: "Regulamin — NIGHTSTATE RP" },
      { name: "description", content: "Regulamin serwera NIGHTSTATE RedM Roleplay. Zasady gry, kary, etyka roleplay." },
      { property: "og:title", content: "Regulamin NIGHTSTATE — kodeks pogranicza" },
      { property: "og:description", content: "Zasady rozgrywki, definicje Fail RP, RDM, VDM oraz konsekwencje ich łamania na serwerze NIGHTSTATE." },
      { property: "og:url", content: "https://nightstate-saloon-showcase.lovable.app/regulamin" },
      { name: "twitter:title", content: "Regulamin NIGHTSTATE — kodeks pogranicza" },
      { name: "twitter:description", content: "Zasady rozgrywki, Fail RP, RDM, VDM i konsekwencje." },
    ],
    links: [{ rel: "canonical", href: "https://nightstate-saloon-showcase.lovable.app/regulamin" }],
  }),
  component: RegulaminPage,
});

type Rule = string | { text: string; tags?: string[] };

const sections: { title: string; intro?: string; rules: Rule[] }[] = [
  {
    title: "Najważniejsza zasada",
    rules: [
      "Jeśli będziesz grał tak, abyś tylko Ty się dobrze bawił, nie zważając na innych — zostaniesz wykluczony ze społeczności.",
    ],
  },
  {
    title: "Ogólne zasady",
    rules: [
      "Wiek minimalny na Whiteliście 18+.",
      "Zgłaszając nadużycia, takie jak RDM czy VDM można wysyłać za pomocą wiadomości w grze, przez komendę /report, a pełne zgłoszenia należy przesyłać na bota poprzez wiadomości prywatne na discordzie. Bot znajduje się na liście członków serwera na samej górze.",
      "Wymagane jest posiadanie dobrej jakości mikrofonu, jeśli będzie cię słabo słychać, jest szansa na wykluczenie cię z serwera.",
      "ERP (Erotic Roleplay) jest dozwolony wyłącznie w miejscach ustronnych, bez wciągania do niego postronnych osób. Ważne, aby wziąć pod uwagę innych graczy, którzy mogą prowadzić transmisje na platformach, które nie dopuszczają takich zachowań.",
      "Obowiązuje 10min immunitetu po restarcie, gdzie zabronione są napady, kradzieże, aby każdy gracz mógł wejść na serwer i zorganizować się do dalszej rozgrywki.",
      "Podczas rozgrywki na serwerze, gracz powinien angażować się w odgrywany scenariusz i wykorzystać swoje umiejętności aktorskie do prowadzenia postaci. W przypadku, gdy gracz nie będzie wykazywał podstawowych umiejętności RolePlay, zostanie wykluczony ze społeczności.",
      "Zabronione jest przenoszenie i wyśmiewanie graczy, którzy w swojej rozgrywce kierują się odgrywaniem RolePlay i wcielają się w swoją postać. Każdy gracz serwera powinien mieć na uwadze, że działanie takich postaci opiera się na ich ocha­rakteryzowaniu, którego nie należy mylić z decyzjami i zachowaniami gracza, który kieruje daną postacią.",
      "Zabronione jest zarówno kopiowanie jak i udostępnianie treści aplikacji AllowList. Każda aplikacja powinna być unikalna i stworzona bezpośrednio przez osobę, która ubiega się o dołączenie na serwer. W przypadku wykrycia kopii — wszyscy zaangażowani zostaną odrzuceni.",
    ],
  },
  {
    title: "Nadużycia / Fail RP",
    tagsForTitle: ["Klasa 2", "Klasa 3"],
    rules: [
      "Nadmierne mówienie / Organizowanie / Dawanie info podczas BW (Brutally Wounded).",
      "Nadużywanie skryptów do omijania anty-afka, będzie również się z wykluczeniem z rozgrywki.",
      { text: "Nadużywanie objaw'ów, aby zarobić jak najwięcej pieniędzy, w jak najkrótszym czasie bez elementów roleplay jest zakazane.", tags: ["Powergaming"] },
      "Nadużywanie funkcji przenoszenia drugiego obywatela, podczas zatrzymania lub zabrania jego postaci.",
      "Omijanie używania komendy /me podczas rozgrywki z innymi graczami, kiedy zadają oni pytania Twojej postaci, jest zabronione.",
      "Zakazane jest powodowanie zaangażowania w tą samą akcję po użyciu pomocy medycznej.",
      "Zakazuje się bezpodstawnego porywania funkcjonariuszy EMS lub PD. Porwanie funkcjonariusza powinno mieć mocne podstawy RP.",
      "Zakazuje się podawania informacji innym postaciom podczas znajdowania się w stanie BW. W takiej sytuacji gracz powinien skupić się na odgrywaniu bólu.",
    ] as Rule[],
  } as any,
  {
    title: "RDM lub VDM",
    tagsForTitle: ["Klasa 3", "Klasa 4"],
    rules: [
      "Zakazane jest atakowanie innego gracza/grupy graczy bez nieobliczalnej inicjacji, bez żadnej historii czy też scenariusza, które doprowadziłby Twoją postać do tej sytuacji.",
      "Zakazane jest nadużywanie pojazdów do atakowania innych graczy, przy wysokiej prędkości (powyżej 100 mph).",
    ],
  } as any,
  {
    title: "Zasada nowego życia",
    tagsForTitle: ["Klasa 2"],
    rules: [
      "Jeśli Twoja postać trafia do szpitala, bez udzielania pomocy medycznej, masz obowiązek zapomnieć całą sytuację, która doprowadziła Cię do tego.",
      "Nie możesz użyć opcji odradzania się w szpitalu, jeśli masz świadomość, że policja lub karetka jest w drodze na miejsce.",
      "Masz obowiązek podjęcia próby skontaktowania się z pomocą medyczną.",
    ],
  } as any,
];

function Tag({ children, variant = "primary" }: { children: React.ReactNode; variant?: "primary" | "accent" }) {
  const cls =
    variant === "accent"
      ? "border-accent/50 bg-accent/15 text-accent"
      : "border-primary/50 bg-primary/15 text-primary";
  return (
    <span className={`ml-1 inline-flex items-center rounded-md border px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-widest ${cls}`}>
      {children}
    </span>
  );
}

function RegulaminPage() {
  // Lekka ochrona: blokujemy kopiowanie i menu kontekstowe, ale treść jest widoczna.
  useEffect(() => {
    const prevent = (e: Event) => e.preventDefault();
    document.addEventListener("copy", prevent);
    document.addEventListener("cut", prevent);
    document.addEventListener("contextmenu", prevent);
    return () => {
      document.removeEventListener("copy", prevent);
      document.removeEventListener("cut", prevent);
      document.removeEventListener("contextmenu", prevent);
    };
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Kodeks Pogranicza"
        title="Regulamin"
        highlight="serwera"
        lead="Każdy gracz ma obowiązek stosowania się do poniższego regulaminu. Za nieprzestrzeganie go będą wyciągane konsekwencje. Każda sprawa jest rozpatrywana indywidualnie."
        image={bankAsset.url}
      />
      <Ticker label="Zasady Nightstate" />

      <section
        className="mx-auto max-w-[1100px] px-6 py-[68px]"
        style={{ userSelect: "none", WebkitUserSelect: "none" } as React.CSSProperties}
      >
        <div className="space-y-5">
          {sections.map((s: any, idx) => (
            <Reveal key={s.title} delay={idx * 60}>
              <article className="card-surface lift frame-corners overflow-hidden rounded-lg">
                <header className="flex flex-wrap items-center gap-2 border-b border-border/70 bg-card/40 px-6 py-4">
                  <span className="wax-seal mr-1 text-[12px]">{String(idx + 1).padStart(2, "0")}</span>
                  <h2 className="text-display text-[14px] uppercase leading-none text-paper">
                    {s.title}
                  </h2>
                  {s.tagsForTitle?.map((t: string, i: number) => (
                    <Tag key={t} variant={i % 2 === 0 ? "primary" : "accent"}>{t}</Tag>
                  ))}
                </header>
                <ul className="space-y-3 px-6 py-5 text-[11px] leading-[1.6] text-paper/80">
                  {s.rules.map((r: Rule, i: number) => {
                    const text = typeof r === "string" ? r : r.text;
                    const tags = typeof r === "string" ? [] : r.tags ?? [];
                    return (
                      <li key={i} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
                        <span>
                          {text}
                          {tags.map((t) => (
                            <Tag key={t} variant="accent">{t}</Tag>
                          ))}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <OrnamentDivider>Wersja 4.2</OrnamentDivider>

        <p className="text-center text-[9px] uppercase leading-none tracking-[0.3em] text-paper/50">
          Ostatnia aktualizacja: 26 czerwca 2026
        </p>
      </section>
    </>
  );
}
