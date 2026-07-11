import { Star } from "@/components/page-hero";

const FACTIONS = [
  "Bractwo Holloway",
  "Szeryfostwo Blackwater",
  "Kartel Del Lobo",
  "Kompania Kolejowa",
  "Poszukiwacze Złota",
  "Klan O'Driscoll",
  "Bank Van Horn",
  "Łowcy Nagród",
  "Rewolwerowcy z Armadillo",
  "Kaznodzieje Pustyni",
];

export function FactionsMarquee() {
  const items = [...FACTIONS, ...FACTIONS];
  return (
    <section className="relative border-y border-border/70 bg-card/40 py-6">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap px-6">
        {items.map((f, i) => (
          <span key={i} className="inline-flex items-center gap-6 text-[11px] uppercase leading-none text-paper/80">
            <span className="transition hover:text-primary">{f}</span>
            <Star className="h-2.5 w-2.5 text-primary/70" />
          </span>
        ))}
      </div>
    </section>
  );
}
