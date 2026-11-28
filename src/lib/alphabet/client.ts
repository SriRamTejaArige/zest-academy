// Browser-only helpers for /alphabet: read-aloud, saved progress and fluency history.
// Everything is stored in this browser (localStorage). Each access is guarded because
// storage can be blocked (private windows, server rendering, strict settings).

import { useCallback, useEffect, useState } from "react";

const PROGRESS_KEY = "zest-alphabet-progress-v1";
const FLUENCY_KEY = "zest-alphabet-fluency-v1";

function readJSON<T>(key: string, fallback: T): T {
  try {
    if (typeof window === "undefined") return fallback;
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage unavailable: progress lasts for this visit only.
  }
}

/** Shared state backed by localStorage; starts empty so server and client markup match. */
function useStored<T>(key: string, empty: T) {
  const [value, setValue] = useState<T>(empty);
  useEffect(() => {
    setValue(readJSON(key, empty));
    const onStorage = (e: StorageEvent) => {
      if (e.key === key) setValue(readJSON(key, empty));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const update = useCallback(
    (fn: (prev: T) => T) => {
      setValue((prev) => {
        const next = fn(prev);
        writeJSON(key, next);
        return next;
      });
    },
    [key],
  );
  return [value, update] as const;
}

/** Stars (1–3) per item. Keys look like "phonics/sh", "spelling/floss". */
export type Progress = Record<string, number>;

export function useProgress() {
  const [progress, update] = useStored<Progress>(PROGRESS_KEY, {});
  const saveStars = useCallback(
    (key: string, stars: number) =>
      update((p) => ({ ...p, [key]: Math.max(p[key] ?? 0, stars) })),
    [update],
  );
  return { progress, saveStars };
}

export type FluencyRun = {
  at: number;
  mode: "words" | "sentences";
  wcpm: number;
  accuracy: number;
};
type FluencyStore = Record<string, FluencyRun[]>;

export function useFluencyHistory(kitId: string) {
  const [store, update] = useStored<FluencyStore>(FLUENCY_KEY, {});
  const add = useCallback(
    (run: FluencyRun) =>
      update((s) => ({ ...s, [kitId]: [...(s[kitId] ?? []), run].slice(-50) })),
    [kitId, update],
  );
  return { runs: store[kitId] ?? [], add, all: store };
}

let cachedVoice: SpeechSynthesisVoice | null | undefined;

function pickVoice(): SpeechSynthesisVoice | null {
  if (cachedVoice !== undefined) return cachedVoice;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null; // not loaded yet; try again next time
  cachedVoice =
    voices.find(
      (v) => /en-GB/i.test(v.lang) && /female|libby|sonia|serena/i.test(v.name),
    ) ??
    voices.find((v) => /en-GB/i.test(v.lang)) ??
    voices.find((v) => /^en/i.test(v.lang)) ??
    null;
  return cachedVoice;
}

export function canSpeak() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

/** Read text aloud with the device's built-in voice. */
export function speak(
  text: string,
  opts: { rate?: number; queue?: boolean } = {},
) {
  if (!canSpeak() || !text) return;
  try {
    if (!opts.queue) window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = opts.rate ?? 0.8;
    const v = pickVoice();
    if (v) u.voice = v;
    u.lang = v?.lang ?? "en-GB";
    window.speechSynthesis.speak(u);
  } catch {
    // Speech not available; the page still works silently.
  }
}

/** Speak parts one after another, e.g. syllables: "ba", "na", "na". */
export function speakParts(parts: string[]) {
  parts.forEach((p, i) => speak(p, { rate: 0.7, queue: i > 0 }));
}

export function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function sample<T>(items: T[], n: number): T[] {
  return shuffle(items).slice(0, n);
}

export function starsFor(score: number, total: number) {
  if (score >= total) return 3;
  if (score >= Math.ceil(total * 0.66)) return 2;
  return 1;
}
