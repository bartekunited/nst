import { useEffect, useRef, useState } from "react";
import audioAsset from "@/assets/western-cinematic.mp3.asset.json";

const STORAGE_KEY = "nightstate_audio_muted";

export function AmbientAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [muted, setMuted] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  });
  const [playing, setPlaying] = useState(false);
  const [interacted, setInteracted] = useState(false);

  // Start playback after first user interaction (browsers block autoplay).
  useEffect(() => {
    const start = () => {
      if (interacted) return;
      setInteracted(true);
      const audio = audioRef.current;
      if (!audio) return;
      audio.volume = 0.03;
      audio.play().catch(() => {});
    };
    window.addEventListener("click", start, { once: true });
    window.addEventListener("keydown", start, { once: true });
    return () => {
      window.removeEventListener("click", start);
      window.removeEventListener("keydown", start);
    };
  }, [interacted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = muted;
  }, [muted]);

  const toggle = () => {
    const next = !muted;
    setMuted(next);
    try {
      localStorage.setItem(STORAGE_KEY, String(next));
    } catch {}
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={audioAsset.url}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={muted ? "Włącz muzykę" : "Wycisz muzykę"}
        className="inline-flex items-center justify-center rounded-md border border-paper/20 bg-card px-2.5 py-2 text-paper/80 transition hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        {muted ? (
          <MutedIcon />
        ) : (
          <SoundIcon />
        )}
        <span className="sr-only">{muted ? "Włącz muzykę" : "Wycisz muzykę"}</span>
      </button>
    </>
  );
}

function SoundIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}

function MutedIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  );
}
