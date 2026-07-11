import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { DISCORD_URL } from "@/lib/site";

type Item = {
  id: string;
  label: string;
  hint: string;
  keywords: string;
  action: () => void;
};

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const navigate = useNavigate();
  const listboxId = "cmdk-listbox";

  const items: Item[] = useMemo(
    () => [
      { id: "home", label: "Strona główna", hint: "/", keywords: "home start główna", action: () => navigate({ to: "/" }) },
      { id: "info", label: "O serwerze", hint: "/info", keywords: "info about serwer", action: () => navigate({ to: "/info" }) },
      { id: "lore", label: "Lore serwera", hint: "/lore", keywords: "lore historia fabuła", action: () => navigate({ to: "/lore" }) },
      { id: "poradnik", label: "Jak zagrać?", hint: "/poradnik", keywords: "poradnik guide how redm", action: () => navigate({ to: "/poradnik" }) },
      { id: "regulamin", label: "Regulamin", hint: "/regulamin", keywords: "regulamin rules zasady", action: () => navigate({ to: "/regulamin" }) },
      { id: "panel", label: "Panel gracza", hint: "/panel", keywords: "panel konto whitelist", action: () => navigate({ to: "/panel" }) },
      { id: "discord", label: "Dołącz na Discord", hint: "external", keywords: "discord dołącz zaproszenie", action: () => window.open(DISCORD_URL, "_blank", "noreferrer") },
    ],
    [navigate]
  );

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return items;
    return items.filter((i) => (i.label + " " + i.keywords + " " + i.hint).toLowerCase().includes(s));
  }, [items, q]);

  // Global hotkey (Ctrl/⌘+K). Escape is handled inside the dialog so it
  // doesn't fight with other keyboard consumers while the palette is closed.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Remember what was focused before opening so we can restore focus on close.
  useEffect(() => {
    if (open) {
      returnFocusRef.current = (document.activeElement as HTMLElement) ?? null;
      setQ("");
      setIdx(0);
      // Lock body scroll while overlay is open.
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const t = setTimeout(() => inputRef.current?.focus(), 20);
      return () => {
        clearTimeout(t);
        document.body.style.overflow = prev;
        // Restore focus to the trigger that opened the palette.
        returnFocusRef.current?.focus?.();
      };
    }
  }, [open]);

  useEffect(() => setIdx(0), [q]);

  // Keep the highlighted option visible when navigating with keys.
  useEffect(() => {
    if (!open || !listRef.current) return;
    const el = listRef.current.querySelector<HTMLElement>(`[data-index="${idx}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [idx, open, filtered.length]);

  if (!open) return null;

  const run = (i: Item) => {
    setOpen(false);
    i.action();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      return;
    }
    if (e.key === "Home") {
      e.preventDefault();
      setIdx(0);
      return;
    }
    if (e.key === "End") {
      e.preventDefault();
      setIdx(Math.max(0, filtered.length - 1));
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      const it = filtered[idx];
      if (it) run(it);
      return;
    }
    // Focus trap — Tab / Shift+Tab cycles within the dialog.
    if (e.key === "Tab" && dialogRef.current) {
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  const activeId = filtered[idx] ? `cmdk-opt-${filtered[idx].id}` : undefined;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[14vh]"
      onClick={() => setOpen(false)}
      onKeyDown={onKeyDown}
    >
      <div className="absolute inset-0 bg-ink/80 backdrop-blur-sm animate-fade-in" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Wyszukiwanie i nawigacja"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[560px] overflow-hidden rounded-xl border border-border bg-card shadow-[0_40px_120px_-30px_oklch(0_0_0/.9)] animate-scale-in"
      >
        <div aria-live="polite" aria-atomic="true" className="sr-only">
          {filtered[idx] ? `${filtered[idx].label}, ${idx + 1} z ${filtered.length}` : ""}
        </div>
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <span className="text-[10px] uppercase tracking-[0.25em] text-primary" aria-hidden>⌘K</span>
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Szukaj strony lub akcji…"
            aria-label="Szukaj strony lub akcji"
            role="combobox"
            aria-expanded="true"
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-activedescendant={activeId}
            className="w-full bg-transparent text-[13px] text-paper placeholder:text-paper/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded border border-border px-1.5 py-0.5 text-[9px] uppercase text-paper/70 hover:text-primary"
            aria-label="Zamknij (Escape)"
          >
            esc
          </button>
        </div>
        <ul
          ref={listRef}
          id={listboxId}
          role="listbox"
          aria-label="Wyniki"
          className="max-h-[50vh] overflow-y-auto py-2"
        >
          {filtered.length === 0 && (
            <li className="px-4 py-6 text-center text-[11px] uppercase tracking-[0.25em] text-paper/45">
              Brak wyników
            </li>
          )}
          {filtered.map((i, k) => {
            const selected = k === idx;
            return (
              <li key={i.id} role="presentation">
                <button
                  type="button"
                  id={`cmdk-opt-${i.id}`}
                  role="option"
                  aria-selected={selected}
                  data-index={k}
                  tabIndex={-1}
                  onMouseEnter={() => setIdx(k)}
                  onClick={() => run(i)}
                  className={`flex w-full items-center justify-between gap-4 px-4 py-3 text-left text-[12px] transition ${
                    selected
                      ? "bg-primary/15 text-primary border-l-2 border-primary"
                      : "border-l-2 border-transparent text-paper hover:bg-card/60"
                  }`}
                >
                  <span>{i.label}</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-paper/50">{i.hint}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center justify-between border-t border-border px-4 py-2 text-[9px] uppercase tracking-[0.25em] text-paper/50">
          <span>↑ ↓ nawigacja · ↵ wybierz</span>
          <span>tab · esc</span>
        </div>
      </div>
    </div>
  );
}
