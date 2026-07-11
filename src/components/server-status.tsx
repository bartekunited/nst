import { useEffect, useState } from "react";
import { Reveal } from "@/components/reveal";
import { CountUp } from "@/components/count-up";
import { DISCORD_URL } from "@/lib/site";

// Live-looking status card. Values are simulated locally with a stable seed
// so they don't jump between refreshes but still animate over time — ready
// to be swapped for a real API later.
function useSimulatedStatus() {
  const [players, setPlayers] = useState(148);
  const [ping, setPing] = useState(38);
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setPlayers((p) => {
        const next = p + Math.round((Math.random() - 0.5) * 4);
        return Math.max(96, Math.min(220, next));
      });
      setPing((p) => {
        const next = p + Math.round((Math.random() - 0.5) * 6);
        return Math.max(22, Math.min(72, next));
      });
      setOnline(Math.random() > 0.02);
    }, 4200);
    return () => clearInterval(id);
  }, []);

  return { players, ping, online, slots: 220, uptime: 99.7 };
}

export function ServerStatus() {
  const s = useSimulatedStatus();
  const fill = Math.round((s.players / s.slots) * 100);

  return (
    <section className="relative bg-background px-8 py-20 lg:px-12 lg:py-24">
      <Reveal className="mx-auto mb-10 max-w-[720px] text-center">
        <div className="mb-4 inline-flex items-center gap-2.5 rounded-md border border-paper/15 bg-card px-3.5 py-2 text-[11px] uppercase leading-none text-paper">
          <span className="relative grid h-2 w-2 place-items-center">
            <span className={`absolute inset-0 rounded-full ${s.online ? "animate-glow-pulse bg-primary" : "bg-destructive"}`} />
            <span className={`relative h-2 w-2 rounded-full ${s.online ? "bg-primary shadow-[0_0_14px_var(--color-primary)]" : "bg-destructive"}`} />
          </span>
          {s.online ? "Serwer online" : "Serwer offline"}
        </div>
        <h2 className="text-display text-[2.2rem] uppercase leading-none text-paper sm:text-[2.6rem] lg:text-[3rem]">
          Stan <span className="text-primary">serwera</span>
        </h2>
      </Reveal>

      <div className="mx-auto grid max-w-[1080px] gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        <StatTile
          value={<CountUp to={s.players} className="text-display text-[2rem] leading-none text-primary" />}
          suffix={<span className="text-paper/55">/{s.slots}</span>}
          label="Graczy online"
        />
        <StatTile
          value={<CountUp to={s.ping} className="text-display text-[2rem] leading-none text-primary" />}
          suffix={<span className="text-paper/55"> ms</span>}
          label="Ping do serwera"
        />
        <StatTile
          value={<CountUp to={s.uptime} decimals={1} className="text-display text-[2rem] leading-none text-primary" />}
          suffix={<span className="text-paper/55"> %</span>}
          label="Uptime (30 dni)"
        />
        <StatTile
          value={<CountUp to={fill} className="text-display text-[2rem] leading-none text-primary" />}
          suffix={<span className="text-paper/55"> %</span>}
          label="Zapełnienie"
        />
      </div>

      <div className="mx-auto mt-6 max-w-[1080px]">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-card">
          <div
            className="h-full rounded-full bg-primary shadow-[0_0_14px_var(--color-primary)] transition-[width] duration-1000 ease-out"
            style={{ width: `${fill}%` }}
          />
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[10px] uppercase leading-none tracking-[0.25em] text-paper/55">
          <span>connect play.nightstate.pl</span>
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-paper/25 bg-card px-3 py-2 text-[10px] uppercase leading-none text-paper transition hover:-translate-y-0.5 hover:border-primary hover:text-primary"
          >
            Kolejka na discordzie
          </a>
        </div>
      </div>
    </section>
  );
}

function StatTile({ value, suffix, label }: { value: React.ReactNode; suffix?: React.ReactNode; label: string }) {
  return (
    <div className="group bg-card p-6 text-center transition hover:bg-card/70">
      <p className="flex items-baseline justify-center gap-1 transition group-hover:scale-[1.04]">
        {value}
        {suffix}
      </p>
      <p className="mt-2 text-[9px] uppercase leading-none tracking-[0.25em] text-paper/55">{label}</p>
    </div>
  );
}
