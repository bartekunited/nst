import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Ticker, OrnamentDivider } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import outlawAsset from "@/assets/bank-wide.png.asset.json";
import sheriffAsset from "@/assets/card-kneel.png.asset.json";
import stableAsset from "@/assets/card-bank.png.asset.json";
import townAsset from "@/assets/lore-brush.png.asset.json";

export const Route = createFileRoute("/lore")({
  head: () => ({
    meta: [
      { title: "Lore — NIGHTSTATE RP" },
      { name: "description", content: "Historia, frakcje i świat NIGHTSTATE — polskiego serwera RedM Roleplay." },
      { property: "og:title", content: "Lore NIGHTSTATE — historia świata i frakcji" },
      { property: "og:description", content: "Kronika pogranicza końca XIX wieku — miasta, frakcje i najważniejsze wydarzenia serwera NIGHTSTATE." },
      { property: "og:url", content: "https://nightstate-saloon-showcase.lovable.app/lore" },
      { name: "twitter:title", content: "Lore NIGHTSTATE — historia świata i frakcji" },
      { name: "twitter:description", content: "Kronika pogranicza końca XIX wieku — miasta, frakcje i wydarzenia serwera NIGHTSTATE." },
    ],
    links: [{ rel: "canonical", href: "https://nightstate-saloon-showcase.lovable.app/lore" }],
  }),
  component: LorePage,
});

function Chapter({
  roman, year, title, children, image, reverse,
}: { roman: string; year: string; title: string; children: React.ReactNode; image: string; reverse?: boolean }) {
  return (
    <section className={`grid gap-7 lg:grid-cols-2 lg:items-center ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
      <Reveal>
        <div className="group grain frame-corners overflow-hidden rounded-lg border border-border lift">
          <img src={image} alt="" className="h-[340px] w-full object-cover transition duration-[1.6s] group-hover:scale-[1.08]" loading="lazy" />
        </div>
      </Reveal>
      <Reveal delay={120}>
        <div>
          <div className="flex items-center gap-3">
            <span className="wax-seal text-[12px]">{roman}</span>
            <p className="text-display text-[10px] uppercase leading-none tracking-[0.3em] text-primary">{year}</p>
          </div>
          <h2 className="mt-4 text-display text-[1.8rem] uppercase leading-[1.05] text-paper sm:text-[2rem]">{title}</h2>
          <div className="mt-4 space-y-3 text-[11px] leading-[1.55] text-paper/80">
            {children}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function LorePage() {
  return (
    <>
      <PageHero
        eyebrow="Lore Serwera"
        title="Kronika"
        highlight="Nightstate"
        lead="Tam, gdzie kończy się prawo, zaczyna się NIGHTSTATE — kraina rdzy, kurzu i niespełnionych obietnic."
        image={outlawAsset.url}
      />
      <Ticker label="Roku Pańskiego 1885" />

      <div className="mx-auto max-w-[1100px] space-y-20 px-6 py-[68px]">
        <Chapter roman="I" year="Rozdział I · 1887" title="Narodziny miasta" image={stableAsset.url}>
          <p>
            Gdy linia kolejowa Cornwall Kerosene &amp; Tar dotarła do podnóża gór Grizzlies, w błotnistej dolinie wyrosło prowizoryczne miasteczko — Nightstate. Pierwsi mieszkańcy szukali srebra, drudzy spokoju, trzeci kryjówki przed Pinkertonami.
          </p>
          <p>
            W ciągu trzech zim z osady wyrosło prawdziwe miasto: salon "Pod Czarnym Koniem", kościół, bank Lemoyne &amp; Trust oraz biuro szeryfa, którego pierwszego właściciela powieszono trzy miesiące po objęciu urzędu.
          </p>
        </Chapter>

        <Chapter roman="II" year="Rozdział II · 1893" title="Wielki napad" image={outlawAsset.url} reverse>
          <p>
            Gang braci Holloway wjechał do Nightstate w mroźny poranek lutego 1893 roku. Wywieźli z banku 84 tysiące dolarów w złocie i zostawili po sobie sześciu trupów, w tym burmistrza.
          </p>
          <p>
            Złoto nigdy nie zostało odzyskane. Mówi się, że spoczywa w jednej z opuszczonych sztolni nad rzeką Dakota — i że każdy, kto je znalazł, milczy już do końca życia.
          </p>
        </Chapter>

        <Chapter roman="III" year="Rozdział III · 1899" title="Czas wyboru" image={sheriffAsset.url}>
          <p>
            Dziś, na progu nowego stulecia, Nightstate stoi na rozdrożu. Federalni próbują zaprowadzić porządek. Bandy walczą o wpływy na szlakach handlowych. Rdzenni mieszkańcy bronią ostatnich skrawków swojej ziemi.
          </p>
          <p>
            Ty wjeżdżasz do miasta z pustymi sakwami i jednym pytaniem — po której stronie staniesz, gdy słońce zajdzie nad pograniczem?
          </p>
        </Chapter>
      </div>

      <section className="relative overflow-hidden bg-paper text-ink">
        <img
          src={townAsset.url}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-left opacity-90 md:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-paper/0 via-paper/55 to-paper/95 md:hidden" />
        <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-paper/10 via-paper/40 to-paper/85" />
        <div className="relative mx-auto flex min-h-[480px] max-w-[1180px] items-end justify-center px-6 py-10 text-center md:min-h-[360px] md:items-center md:justify-end md:px-10 md:py-16 md:text-right">
          <Reveal delay={120} className="max-w-[460px]">
            <h2 className="text-display text-[1.9rem] uppercase leading-none text-ink sm:text-[2.2rem] md:text-[2.4rem]">
              Główne <span className="text-primary">frakcje</span>
            </h2>
            <p className="mt-3 text-[12px] leading-[1.55] text-ink/85 md:ml-auto md:max-w-[440px] md:text-[11px] md:text-ink/80">
              Sześć stronnictw kontroluje losy pogranicza. Wybór, po której staniesz stronie, zdefiniuje twoją grę.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1100px] px-6 py-[68px]">
        <OrnamentDivider>Stronnictwa</OrnamentDivider>
        <div className="grid gap-[14px] sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["US Marshals", "Federalne ramię prawa. Polują na najbardziej poszukiwanych przestępców pogranicza."],
            ["Bractwo Holloway", "Najstarsza i najkrwawsza banda w okolicy. Specjalizują się w napadach na pociągi."],
            ["Lemoyne & Trust", "Bank kontrolujący przepływ pieniądza w trzech stanach. Ma własną prywatną ochronę."],
            ["Plemię Wapiti", "Strażnicy świętych ziem nad rzeką Dakota. Niechętni białym osadnikom."],
            ["Bractwo Górników", "Związek poszukiwaczy złota i srebra. Walczą o uczciwe stawki za wydobycie."],
            ["Stowarzyszenie Łowców", "Trampery, traperzy i myśliwi sprzedający skóry w całym Lemoyne."],
          ].map(([name, desc], i) => (
            <Reveal key={name} delay={i * 60}>
              <article className="card-surface lift frame-corners h-full p-5">
                <h3 className="text-display text-[13px] uppercase leading-tight text-primary">{name}</h3>
                <p className="mt-2 text-[11px] leading-[1.55] text-paper/75">{desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
