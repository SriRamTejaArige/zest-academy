import { createFileRoute, notFound } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { RotateCcw, Timer } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AlphabetShell,
  Btn,
  PageHeader,
  Panel,
  StepHeading,
  alphabetHead,
} from "@/components/alphabet/kit";
import { fluencyKits } from "@/lib/alphabet/catalog";
import {
  sample,
  useFluencyHistory,
  type FluencyRun,
} from "@/lib/alphabet/client";

export const Route = createFileRoute("/alphabet/fluency/$kitId")({
  component: KitPage,
  loader: ({ params }) => {
    const kit = fluencyKits.find((k) => k.id === params.kitId);
    if (!kit) throw notFound();
    return kit;
  },
  head: ({ loaderData }) =>
    alphabetHead(`${loaderData?.title ?? "Fluency"}: fluency kit`),
});

const SECONDS = 60;
type Phase = "ready" | "running" | "pick-last" | "result";
type Mode = "words" | "sentences";

function KitPage() {
  const kit = Route.useLoaderData();
  const { runs, add } = useFluencyHistory(kit.id);
  const words = useMemo(
    () => Array.from(new Set(kit.lessons.flatMap((l) => l.words))),
    [kit],
  );
  const sentences = useMemo(
    () => kit.lessons.flatMap((l) => l.sentences),
    [kit],
  );

  const [mode, setMode] = useState<Mode>("words");
  const [tokens, setTokens] = useState<string[]>([]);
  const [phase, setPhase] = useState<Phase>("ready");
  const [errors, setErrors] = useState<Set<number>>(new Set());
  const [last, setLast] = useState<number | null>(null);
  const [left, setLeft] = useState(SECONDS);
  const [result, setResult] = useState<FluencyRun | null>(null);
  const startedAt = useRef(0);
  const elapsed = useRef(SECONDS);

  const build = (m: Mode) =>
    m === "words"
      ? // 50 words: more than most children can read in a minute, so the timer, not the list, ends the read
        Array.from({ length: 50 }, (_, i) => words[i % words.length]).sort(
          () => Math.random() - 0.5,
        )
      : sample(sentences, 10).join(" ").split(" ");

  // Build the first list after mount so server and client markup match.
  useEffect(() => {
    setTokens(build("words"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kit.id]);

  useEffect(() => {
    if (phase !== "running") return;
    const t = window.setInterval(() => {
      const secs = Math.floor((Date.now() - startedAt.current) / 1000);
      setLeft(Math.max(0, SECONDS - secs));
      if (secs >= SECONDS) {
        elapsed.current = SECONDS;
        setPhase("pick-last");
      }
    }, 200);
    return () => window.clearInterval(t);
  }, [phase]);

  function reset(m: Mode = mode) {
    setMode(m);
    setTokens(build(m));
    setPhase("ready");
    setErrors(new Set());
    setLast(null);
    setLeft(SECONDS);
    setResult(null);
  }

  function start() {
    startedAt.current = Date.now();
    setPhase("running");
  }

  function stopEarly() {
    elapsed.current = Math.max(5, (Date.now() - startedAt.current) / 1000);
    setPhase("pick-last");
  }

  function tapToken(i: number) {
    if (phase === "running") {
      setErrors((s) => {
        const n = new Set(s);
        if (n.has(i)) n.delete(i);
        else n.add(i);
        return n;
      });
    } else if (phase === "pick-last") {
      const attempted = i + 1;
      const wrong = [...errors].filter((e) => e <= i).length;
      const correct = attempted - wrong;
      const run: FluencyRun = {
        at: Date.now(),
        mode,
        wcpm: Math.round((correct * 60) / elapsed.current),
        accuracy: Math.round((correct / attempted) * 100),
      };
      setLast(i);
      setResult(run);
      add(run);
      setPhase("result");
    }
  }

  const instructions: Record<Phase, string> = {
    ready:
      "When the child is ready, press start. The list appears and the minute begins",
    running:
      "Child reads aloud. Tap any word read wrongly to mark it; tap again to undo",
    "pick-last": "Time is up. Tap the last word the child read",
    result: "Result saved on this device",
  };

  return (
    <AlphabetShell>
      <PageHeader
        back={{ to: "/alphabet/fluency", label: "Fluency kits" }}
        title={kit.title}
        description={kit.summary}
        meta={`${words.length} words · ${sentences.length} sentences`}
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px] [&>*]:min-w-0">
        <Panel>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div
              className="inline-flex rounded-md border border-foreground/15 p-0.5"
              role="tablist"
              aria-label="What to read"
            >
              {(["words", "sentences"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  role="tab"
                  aria-selected={mode === m}
                  disabled={phase === "running"}
                  onClick={() => reset(m)}
                  className={cn(
                    "rounded-[6px] px-3 py-1.5 text-sm transition-colors",
                    mode === m
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {m === "words" ? "Word list" : "Sentences"}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "font-mono text-2xl tabular-nums",
                  phase === "running" && left <= 10 && "text-destructive",
                )}
                aria-live="off"
              >
                0:{String(left).padStart(2, "0")}
              </span>
              {phase === "ready" && (
                <Btn variant="primary" onClick={start}>
                  <Timer strokeWidth={1.5} /> Start
                </Btn>
              )}
              {phase === "running" && <Btn onClick={stopEarly}>Stop</Btn>}
              {phase === "result" && (
                <Btn onClick={() => reset()}>
                  <RotateCcw strokeWidth={1.5} /> New read
                </Btn>
              )}
            </div>
          </div>

          <p className="mb-4 text-sm text-muted-foreground">
            {instructions[phase]}
          </p>

          <div
            className={cn(
              "font-reading select-none",
              mode === "words"
                ? "grid grid-cols-3 gap-x-2 gap-y-1 sm:grid-cols-5"
                : "ruled text-3xl leading-relaxed",
              phase === "ready" && "pointer-events-none blur-md",
            )}
            aria-hidden={phase === "ready"}
          >
            {tokens.map((t, i) => (
              <button
                key={i}
                type="button"
                onClick={() => tapToken(i)}
                className={cn(
                  "rounded-md transition-colors",
                  mode === "words"
                    ? "px-2 py-2 text-center text-2xl md:text-3xl"
                    : "mr-[0.3em]",
                  errors.has(i) &&
                    "bg-destructive/15 text-destructive line-through decoration-2",
                  last !== null && i > last && "text-muted-foreground/50",
                  last === i && "shadow-[inset_0_-3px_0_var(--primary)]",
                  phase === "pick-last" && "hover:bg-primary/20",
                  phase === "running" && "hover:bg-secondary",
                )}
              >
                {t}
              </button>
            ))}
          </div>

          {result && (
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-foreground/10 pt-6">
              <div>
                <div className="text-sm text-muted-foreground">
                  Words correct per minute
                </div>
                <div className="mt-1 font-mono text-4xl tabular-nums">
                  {result.wcpm}
                </div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Accuracy</div>
                <div className="mt-1 font-mono text-4xl tabular-nums">
                  {result.accuracy}%
                </div>
              </div>
            </div>
          )}
        </Panel>

        <aside>
          <Panel className="md:p-6">
            <StepHeading
              title="Progress"
              text="Words correct per minute, last 20 reads"
            />
            <RunChart runs={runs.slice(-20)} />
            <ol className="mt-4 divide-y divide-foreground/10 text-sm">
              {runs
                .slice(-6)
                .reverse()
                .map((r) => (
                  <li key={r.at} className="flex justify-between py-2">
                    <span className="text-muted-foreground">
                      {new Date(r.at).toLocaleDateString(undefined, {
                        day: "numeric",
                        month: "short",
                      })}{" "}
                      · {r.mode === "words" ? "words" : "sentences"}
                    </span>
                    <span className="font-mono tabular-nums">
                      {r.wcpm} · {r.accuracy}%
                    </span>
                  </li>
                ))}
            </ol>
          </Panel>
        </aside>
      </div>
    </AlphabetShell>
  );
}

function RunChart({ runs }: { runs: FluencyRun[] }) {
  const W = 300;
  const H = 140;
  const pad = { l: 28, r: 8, t: 8, b: 20 };
  if (runs.length < 2) {
    return (
      <div className="grid h-[140px] place-items-center rounded-lg border border-dashed border-foreground/15 text-sm text-muted-foreground">
        {runs.length ? "One more read to draw a line" : "No reads yet"}
      </div>
    );
  }
  const max = Math.max(20, ...runs.map((r) => r.wcpm));
  const top = Math.ceil(max / 20) * 20;
  const x = (i: number) =>
    pad.l + (i * (W - pad.l - pad.r)) / (runs.length - 1);
  const y = (v: number) => pad.t + (1 - v / top) * (H - pad.t - pad.b);
  const path = runs
    .map((r, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(r.wcpm).toFixed(1)}`)
    .join(" ");
  const ticks = [0, top / 2, top];
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full"
      role="img"
      aria-label="Words correct per minute over recent reads"
    >
      {ticks.map((t) => (
        <g key={t}>
          <line
            x1={pad.l}
            x2={W - pad.r}
            y1={y(t)}
            y2={y(t)}
            stroke="currentColor"
            strokeOpacity={0.1}
          />
          <text
            x={pad.l - 6}
            y={y(t) + 3}
            textAnchor="end"
            className="fill-muted-foreground font-mono text-[9px]"
          >
            {t}
          </text>
        </g>
      ))}
      <path
        d={path}
        fill="none"
        stroke="var(--primary)"
        strokeWidth={2}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {runs.map((r, i) => (
        <circle
          key={r.at}
          cx={x(i)}
          cy={y(r.wcpm)}
          r={i === runs.length - 1 ? 3.5 : 2}
          fill="var(--primary)"
        />
      ))}
      <text
        x={pad.l}
        y={H - 4}
        className="fill-muted-foreground font-mono text-[9px]"
      >
        oldest
      </text>
      <text
        x={W - pad.r}
        y={H - 4}
        textAnchor="end"
        className="fill-muted-foreground font-mono text-[9px]"
      >
        latest
      </text>
    </svg>
  );
}
