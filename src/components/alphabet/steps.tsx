// Interactive activities shared by the phonics, blending and sentence courses.
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, RotateCcw, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  segment,
  TRICKY_WORDS,
  type Lesson,
} from "@/lib/alphabet/phonics-data";
import { sample, shuffle, speak, starsFor } from "@/lib/alphabet/client";
import {
  Btn,
  Choice,
  ResultPanel,
  SpeakButton,
  StepHeading,
  WordUnits,
} from "./kit";

const TRICKY = new Set(TRICKY_WORDS);
const ICON = { strokeWidth: 1.5 };

export function SoundsStep({ lesson }: { lesson: Lesson }) {
  return (
    <div>
      <StepHeading
        title="Meet the sounds"
        text="Tap a card to hear its keyword, then say the sound together"
      />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {lesson.sounds.map((s, i) => (
          <button
            key={`${s.g}-${i}`}
            type="button"
            onClick={() => speak(s.keyword)}
            className="rounded-xl border border-foreground/15 bg-background p-5 text-left transition-colors hover:border-foreground/30 hover:bg-secondary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="font-reading text-5xl">{s.g}</div>
            <div className="mt-3 text-sm">says {s.sound}</div>
            <div className="text-sm text-muted-foreground">
              as in {s.keyword}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

/** Light up each sound unit in turn, then say the whole word. */
export function useSoundOut(word: string) {
  const [active, setActive] = useState(-1);
  const timers = useRef<number[]>([]);
  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => {
    clear();
    setActive(-1);
  }, [word]);
  useEffect(() => clear, []);
  const run = () => {
    clear();
    const units = segment(word);
    units.forEach((_, k) =>
      timers.current.push(window.setTimeout(() => setActive(k), k * 650)),
    );
    timers.current.push(
      window.setTimeout(() => {
        setActive(-1);
        speak(word);
      }, units.length * 650),
    );
  };
  return { active, run };
}

export function BlendStep({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const word = words[i];
  const { active, run } = useSoundOut(word);
  const go = (d: number) => setI((v) => (v + d + words.length) % words.length);
  return (
    <div>
      <StepHeading
        title="Sound it out"
        text="Say each sound as it lights up, then blend them together. A shaded tile is one sound written with more than one letter"
      />
      <div className="flex flex-col items-center gap-8 py-4">
        <div className="font-mono text-xs tabular-nums text-muted-foreground">
          {i + 1} / {words.length}
        </div>
        <div className="ruled w-full max-w-md pb-1 text-center">
          <WordUnits word={word} active={active} size="xl" />
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <Btn variant="primary" onClick={run}>
            Sound it out
          </Btn>
          <SpeakButton text={word} label="Say the word" />
        </div>
        <div className="flex gap-2">
          <Btn variant="ghost" onClick={() => go(-1)}>
            <ArrowLeft {...ICON} /> Previous
          </Btn>
          <Btn variant="ghost" onClick={() => go(1)}>
            Next <ArrowRight {...ICON} />
          </Btn>
        </div>
      </div>
    </div>
  );
}

export function BuildStep({
  words,
  onDone,
}: {
  words: string[];
  onDone?: () => void;
}) {
  const pool = useMemo(() => {
    const short = words.filter((w) => segment(w).length <= 6);
    return sample(short.length ? short : words, 5);
  }, [words]);
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [status, setStatus] = useState<"idle" | "right" | "wrong">("idle");
  // After the last round there is no word; keep "" so the hooks below stay safe.
  const word = pool[round] ?? "";
  const target = useMemo(() => segment(word), [word]);
  const tiles = useMemo(() => {
    const others = Array.from(new Set(words.flatMap((w) => segment(w)))).filter(
      (u) => !target.includes(u),
    );
    return shuffle([...target, ...sample(others, 3)]);
  }, [target, words]);

  useEffect(() => {
    if (word) speak(word);
  }, [word]);

  const built = picked.map((p) => tiles[p]);
  const done = round >= pool.length;

  useEffect(() => {
    if (done) onDone?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  function tap(idx: number) {
    if (picked.includes(idx) || built.length >= target.length) return;
    const next = [...picked, idx];
    setPicked(next);
    if (next.length === target.length) {
      const ok = next.map((p) => tiles[p]).join("") === target.join("");
      setStatus(ok ? "right" : "wrong");
      if (ok) speak(word);
    }
  }
  const reset = () => {
    setPicked([]);
    setStatus("idle");
  };

  if (done) {
    return (
      <div className="py-10 text-center">
        <Check className="mx-auto h-8 w-8 text-accent" strokeWidth={1.5} />
        <h2 className="mt-3 text-xl font-medium">{pool.length} words built</h2>
        <Btn
          className="mt-6"
          onClick={() => {
            setRound(0);
            reset();
          }}
        >
          <RotateCcw {...ICON} /> Build again
        </Btn>
      </div>
    );
  }

  return (
    <div>
      <StepHeading
        title="Build the word"
        text="Listen to the word, then tap the sound tiles in order to spell it"
      />
      <div className="flex flex-col items-center gap-6">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs tabular-nums text-muted-foreground">
            {round + 1} / {pool.length}
          </span>
          <SpeakButton text={word} label="Hear it again" />
        </div>
        <div className="flex gap-2" aria-live="polite">
          {target.map((_, k) => (
            <div
              key={k}
              className={cn(
                "font-reading grid h-16 min-w-14 place-items-center rounded-lg border border-dashed px-2 text-3xl",
                status === "right" &&
                  "border-solid border-accent/60 bg-accent/10",
                status === "wrong" &&
                  "border-solid border-destructive/50 bg-destructive/10",
                status === "idle" && "border-foreground/25",
              )}
            >
              {built[k] ?? ""}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {tiles.map((t, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => tap(idx)}
              disabled={picked.includes(idx)}
              className="font-reading h-16 min-w-14 rounded-lg border border-foreground/15 bg-card px-3 text-3xl shadow-[0_2px_0_color-mix(in_oklab,var(--foreground)_12%,transparent)] transition-[background-color,opacity,transform] duration-150 hover:bg-secondary active:translate-y-px disabled:opacity-25"
            >
              {t}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <Btn onClick={reset}>
            <RotateCcw {...ICON} /> Clear
          </Btn>
          {status === "right" && (
            <Btn
              variant="primary"
              onClick={() => {
                setRound((r) => r + 1);
                reset();
              }}
            >
              Next word <ArrowRight {...ICON} />
            </Btn>
          )}
        </div>
        {status === "wrong" && (
          <p className="text-sm text-destructive">
            Not quite. Listen again and try once more
          </p>
        )}
      </div>
    </div>
  );
}

/** Reading text: every word can be tapped to hear it. Tricky words are underlined. */
export function ReadingText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <p className={cn("font-reading ruled text-3xl md:text-4xl", className)}>
      {text.split(" ").map((w, k) => {
        const bare = w.replace(/[^a-zA-Z']/g, "");
        return (
          <button
            key={k}
            type="button"
            onClick={() => speak(bare)}
            className={cn(
              "mr-[0.3em] rounded-sm transition-colors hover:bg-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              TRICKY.has(bare.toLowerCase()) &&
                "underline decoration-primary decoration-2 underline-offset-[6px]",
            )}
          >
            {w}
          </button>
        );
      })}
    </p>
  );
}

export function ReadStep({ sentences }: { sentences: string[] }) {
  return (
    <div>
      <StepHeading
        title="Read it yourself"
        text="Read each sentence aloud. Tap a word if you get stuck. Underlined words are tricky words, learned by sight"
      />
      <ol className="space-y-6">
        {sentences.map((s, i) => (
          <li key={i} className="flex items-start gap-4">
            <span className="mt-4 w-5 shrink-0 text-right font-mono text-xs tabular-nums text-muted-foreground">
              {i + 1}
            </span>
            <ReadingText text={s} className="flex-1" />
            <SpeakButton text={s} className="mt-2" />
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Pick the word that completes a sentence. Built from a lesson's own words and sentences. */
export function MissingWordStep({
  lesson,
  onFinish,
}: {
  lesson: Lesson;
  onFinish: (stars: number) => void;
}) {
  const make = () => {
    const wordSet = new Set(lesson.words.map((w) => w.toLowerCase()));
    const items = lesson.sentences
      .map((s) => {
        const parts = s.split(" ");
        const idx = parts.findIndex((p) =>
          wordSet.has(p.replace(/[^a-zA-Z]/g, "").toLowerCase()),
        );
        if (idx < 0) return null;
        const answer = parts[idx].replace(/[^a-zA-Z]/g, "");
        const wrong = sample(
          lesson.words.filter((w) => w.toLowerCase() !== answer.toLowerCase()),
          2,
        );
        return { parts, idx, answer, options: shuffle([answer, ...wrong]) };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
    return items;
  };
  const [items, setItems] = useState(make);
  const [q, setQ] = useState(0);
  const [score, setScore] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const item = items[q];

  if (!items.length)
    return (
      <p className="text-muted-foreground">No sentence check for this set.</p>
    );

  if (finished) {
    const stars = starsFor(score, items.length);
    return (
      <ResultPanel score={score} total={items.length} stars={stars}>
        <Btn
          onClick={() => {
            setItems(make());
            setQ(0);
            setScore(0);
            setChosen(null);
            setFinished(false);
          }}
        >
          <RotateCcw {...ICON} /> Try again
        </Btn>
      </ResultPanel>
    );
  }

  const choose = (opt: string) => {
    if (chosen) return;
    setChosen(opt);
    if (opt.toLowerCase() === item.answer.toLowerCase()) setScore((s) => s + 1);
  };
  const next = () => {
    if (q + 1 >= items.length) {
      onFinish(starsFor(score, items.length));
      setFinished(true);
      return;
    }
    setQ((v) => v + 1);
    setChosen(null);
  };

  const punct = item.parts[item.idx].replace(/[a-zA-Z]/g, "");
  return (
    <div>
      <StepHeading
        title="Sentence check"
        text="Read the sentence and choose the word that fits the gap"
      />
      <div className="mb-2 font-mono text-xs tabular-nums text-muted-foreground">
        {q + 1} / {items.length}
      </div>
      <p className="font-reading ruled text-3xl md:text-4xl">
        {item.parts.map((p, k) =>
          k === item.idx ? (
            <span
              key={k}
              className="mr-[0.3em] inline-block min-w-[3em] border-b-2 border-primary text-center"
            >
              {chosen ? item.answer : " "}
              {punct}
            </span>
          ) : (
            <span key={k} className="mr-[0.3em]">
              {p}
            </span>
          ),
        )}
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {item.options.map((opt) => {
          const isAnswer = opt.toLowerCase() === item.answer.toLowerCase();
          const state = !chosen
            ? "idle"
            : isAnswer
              ? "right"
              : opt === chosen
                ? "wrong"
                : "dim";
          return (
            <Choice key={opt} state={state} onClick={() => choose(opt)}>
              <span className="font-reading text-3xl">{opt}</span>
            </Choice>
          );
        })}
      </div>
      {chosen && (
        <div className="mt-6 flex justify-end">
          <Btn variant="primary" onClick={next}>
            {q + 1 >= items.length ? "See result" : "Next"}{" "}
            <ArrowRight {...ICON} />
          </Btn>
        </div>
      )}
    </div>
  );
}

/** Hear a word, pick it from three. */
export function ListenQuiz({
  words,
  questions = 6,
  onFinish,
  after,
}: {
  words: string[];
  questions?: number;
  onFinish: (stars: number) => void;
  after?: ReactNode;
}) {
  const make = () => {
    const answers = sample(words, Math.min(questions, words.length));
    return answers.map((answer) => ({
      answer,
      options: shuffle([
        answer,
        ...sample(
          words.filter((w) => w !== answer),
          2,
        ),
      ]),
    }));
  };
  const [qs, setQs] = useState(make);
  const [q, setQ] = useState(0);
  const [score, setScore] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const current = qs[q];

  useEffect(() => {
    if (!finished && current) speak(current.answer);
  }, [current, finished]);

  if (finished) {
    return (
      <ResultPanel
        score={score}
        total={qs.length}
        stars={starsFor(score, qs.length)}
      >
        <Btn
          onClick={() => {
            setQs(make());
            setQ(0);
            setScore(0);
            setChosen(null);
            setFinished(false);
          }}
        >
          <RotateCcw {...ICON} /> Try for more stars
        </Btn>
        {after}
      </ResultPanel>
    );
  }

  const next = () => {
    if (q + 1 >= qs.length) {
      onFinish(starsFor(score, qs.length));
      setFinished(true);
      return;
    }
    setQ((v) => v + 1);
    setChosen(null);
  };

  return (
    <div>
      <StepHeading
        title="Listen and choose"
        text="Hear the word, then tap the one that matches"
      />
      <div className="flex items-center justify-between font-mono text-xs tabular-nums text-muted-foreground">
        <span>
          {q + 1} / {qs.length}
        </span>
        <span>{score} correct</span>
      </div>
      <div className="mt-4 flex justify-center">
        <SpeakButton text={current.answer} label="Play the word" />
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {current.options.map((opt) => {
          const state = !chosen
            ? "idle"
            : opt === current.answer
              ? "right"
              : opt === chosen
                ? "wrong"
                : "dim";
          return (
            <Choice
              key={opt}
              state={state}
              onClick={() => {
                if (chosen) return;
                setChosen(opt);
                if (opt === current.answer) setScore((s) => s + 1);
              }}
            >
              <span className="font-reading text-3xl md:text-4xl">{opt}</span>
            </Choice>
          );
        })}
      </div>
      {chosen && (
        <div className="mt-6 flex justify-end">
          <Btn variant="primary" onClick={next}>
            {q + 1 >= qs.length ? "See result" : "Next"}{" "}
            <ArrowRight {...ICON} />
          </Btn>
        </div>
      )}
    </div>
  );
}
