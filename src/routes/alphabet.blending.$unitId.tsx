import { createFileRoute, notFound } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AlphabetShell,
  Btn,
  Meter,
  PageHeader,
  Panel,
  SpeakButton,
  Stepper,
  WordUnits,
  alphabetHead,
} from "@/components/alphabet/kit";
import { ListenQuiz, useSoundOut } from "@/components/alphabet/steps";
import { blendUnits } from "@/lib/alphabet/catalog";
import { speak, useProgress } from "@/lib/alphabet/client";

export const Route = createFileRoute("/alphabet/blending/$unitId")({
  component: BlendUnitPage,
  loader: ({ params }) => {
    const unit = blendUnits.find((u) => u.id === params.unitId);
    if (!unit) throw notFound();
    return unit;
  },
  head: ({ loaderData }) =>
    alphabetHead(`${loaderData?.title ?? "Blending"}: blending practice`),
});

const PER_LINE = 4;

function BlendUnitPage() {
  const unit = Route.useLoaderData();
  const { saveStars } = useProgress();
  const [step, setStep] = useState(0);

  const groups = useMemo(
    () =>
      unit.lessons.map((l) => {
        const lines: string[][] = [];
        for (let i = 0; i < l.words.length; i += PER_LINE)
          lines.push(l.words.slice(i, i + PER_LINE));
        return { lesson: l, lines };
      }),
    [unit],
  );
  const allWords = useMemo(
    () => Array.from(new Set(unit.lessons.flatMap((l) => l.words))),
    [unit],
  );
  const lineCount = groups.reduce((n, g) => n + g.lines.length, 0);
  const [read, setRead] = useState<Set<string>>(new Set());

  return (
    <AlphabetShell>
      <PageHeader
        back={{ to: "/alphabet/blending", label: "Blending practice" }}
        title={unit.title}
        description={unit.summary}
        meta={`${allWords.length} words · ${lineCount} lines`}
      />
      <Stepper
        steps={["Blend the lines", "Check"]}
        current={step}
        onSelect={setStep}
      />
      <Panel>
        {step === 0 ? (
          <div>
            <div className="mb-6 flex flex-wrap items-center gap-4">
              <p className="flex-1 text-sm text-muted-foreground">
                Tap a word to sound it out. Read each line aloud, then tick it
                off
              </p>
              <div className="flex w-48 items-center gap-3">
                <Meter value={(read.size / lineCount) * 100} />
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {read.size}/{lineCount}
                </span>
              </div>
            </div>
            {groups.map(({ lesson, lines }) => (
              <div key={lesson.id} className="mb-8 last:mb-0">
                <h2 className="mb-2 text-sm text-muted-foreground">
                  {lesson.title}
                </h2>
                <ol className="divide-y divide-foreground/10 border-y border-foreground/10">
                  {lines.map((line, i) => {
                    const id = `${lesson.id}-${i}`;
                    const done = read.has(id);
                    return (
                      <li key={id} className="flex items-center gap-3 py-3">
                        <div className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-4">
                          {line.map((w) => (
                            <BlendWord key={w} word={w} />
                          ))}
                        </div>
                        <SpeakButton text={line.join(", ")} />
                        <button
                          type="button"
                          aria-pressed={done}
                          aria-label={done ? "Line read" : "Mark line as read"}
                          onClick={() =>
                            setRead((s) => {
                              const n = new Set(s);
                              if (n.has(id)) n.delete(id);
                              else n.add(id);
                              return n;
                            })
                          }
                          className={cn(
                            "grid h-10 w-10 shrink-0 place-items-center rounded-md border transition-colors",
                            done
                              ? "border-accent/60 bg-accent/15 text-accent"
                              : "border-foreground/15 text-transparent hover:text-muted-foreground",
                          )}
                        >
                          <Check className="h-4 w-4" strokeWidth={2} />
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
            <div className="mt-6 flex justify-end">
              <Btn variant="primary" onClick={() => setStep(1)}>
                Go to the check
              </Btn>
            </div>
          </div>
        ) : (
          <ListenQuiz
            words={allWords}
            questions={8}
            onFinish={(s) => saveStars(`blending/${unit.id}`, s)}
          />
        )}
      </Panel>
    </AlphabetShell>
  );
}

function BlendWord({ word }: { word: string }) {
  const { active, run } = useSoundOut(word);
  return (
    <button
      type="button"
      onClick={run}
      onDoubleClick={() => speak(word)}
      className="rounded-lg px-2 py-2 text-left transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <WordUnits word={word} active={active} size="md" />
    </button>
  );
}
