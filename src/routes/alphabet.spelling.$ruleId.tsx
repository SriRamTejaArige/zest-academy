import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AlphabetShell,
  btnClass,
  Btn,
  Choice,
  PageHeader,
  Panel,
  ResultPanel,
  SpeakButton,
  StepHeading,
  Stepper,
  alphabetHead,
} from "@/components/alphabet/kit";
import { spellingRules, type SpellingRule } from "@/lib/alphabet/spelling-data";
import {
  sample,
  shuffle,
  speak,
  starsFor,
  useProgress,
} from "@/lib/alphabet/client";

export const Route = createFileRoute("/alphabet/spelling/$ruleId")({
  component: RulePage,
  loader: ({ params }) => {
    const i = spellingRules.findIndex((r) => r.id === params.ruleId);
    if (i < 0) throw notFound();
    return {
      rule: spellingRules[i],
      prev: spellingRules[i - 1],
      next: spellingRules[i + 1],
    };
  },
  head: ({ loaderData }) =>
    alphabetHead(
      loaderData
        ? `Rule ${loaderData.rule.number}: ${loaderData.rule.title}`
        : "Spelling rule",
      loaderData?.rule.rule,
    ),
});

const ICON = { strokeWidth: 1.5 };

function RulePage() {
  const { rule, prev, next } = Route.useLoaderData();
  const { saveStars } = useProgress();
  const [step, setStep] = useState(0);
  const [chooseScore, setChooseScore] = useState<number | null>(null);
  useEffect(() => {
    setStep(0);
    setChooseScore(null);
  }, [rule.id]);

  return (
    <AlphabetShell>
      <PageHeader
        back={{
          to: "/alphabet/spelling",
          label: `Spelling rules, level ${rule.level}`,
        }}
        title={rule.title}
        meta={`Rule ${rule.number} of ${spellingRules.length}`}
      />
      <Stepper
        steps={["Learn", "Listen and choose", "Write"]}
        current={step}
        onSelect={setStep}
      />
      <Panel>
        {step === 0 && <LearnStep rule={rule} onNext={() => setStep(1)} />}
        {step === 1 && (
          <ChooseStep
            key={rule.id}
            rule={rule}
            onFinish={(score) => {
              setChooseScore(score);
              setStep(2);
            }}
          />
        )}
        {step === 2 && (
          <WriteStep
            key={rule.id}
            rule={rule}
            onFinish={(score, total) => {
              const all = score + (chooseScore ?? 0);
              const max =
                total + (chooseScore === null ? 0 : rule.pairs.length);
              saveStars(`spelling/${rule.id}`, starsFor(all, max));
            }}
          />
        )}
      </Panel>
      <div className="mt-4 flex justify-between">
        {prev ? (
          <Link
            to="/alphabet/spelling/$ruleId"
            params={{ ruleId: prev.id }}
            className={btnClass("ghost", "md")}
          >
            <ArrowLeft {...ICON} /> Rule {prev.number}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            to="/alphabet/spelling/$ruleId"
            params={{ ruleId: next.id }}
            className={btnClass("ghost", "md")}
          >
            Rule {next.number}: {next.title} <ArrowRight {...ICON} />
          </Link>
        )}
      </div>
    </AlphabetShell>
  );
}

function LearnStep({
  rule,
  onNext,
}: {
  rule: SpellingRule;
  onNext: () => void;
}) {
  return (
    <div>
      <p className="max-w-2xl text-xl leading-relaxed">{rule.rule}</p>
      <h2 className="mt-8 text-sm text-muted-foreground">
        Examples, tap to hear
      </h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {rule.examples.map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => speak(w.replace(/-/g, ""))}
            className="font-reading rounded-lg border border-foreground/15 px-4 py-2 text-2xl transition-colors hover:bg-secondary"
          >
            {w}
          </button>
        ))}
      </div>
      {rule.exceptions.length > 0 && (
        <>
          <h2 className="mt-8 text-sm text-muted-foreground">
            Exceptions to learn by sight
          </h2>
          <p className="font-reading mt-2 text-2xl">
            {rule.exceptions.join(", ")}
          </p>
        </>
      )}
      <div className="mt-8 flex justify-end">
        <Btn variant="primary" onClick={onNext}>
          Listen and choose <ArrowRight {...ICON} />
        </Btn>
      </div>
    </div>
  );
}

function ChooseStep({
  rule,
  onFinish,
}: {
  rule: SpellingRule;
  onFinish: (score: number) => void;
}) {
  const items = useMemo(
    () =>
      shuffle(rule.pairs).map(([right, wrong]) => ({
        right,
        options: shuffle([right, wrong]),
      })),
    [rule],
  );
  const [q, setQ] = useState(0);
  const [score, setScore] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const item = items[q];

  useEffect(() => {
    speak(item.right);
  }, [item]);

  const next = () => {
    if (q + 1 >= items.length) {
      onFinish(score);
      return;
    }
    setQ((v) => v + 1);
    setChosen(null);
  };

  return (
    <div>
      <StepHeading
        title="Listen and choose"
        text="Hear the word, then pick the correct spelling"
      />
      <div className="flex items-center justify-between font-mono text-xs tabular-nums text-muted-foreground">
        <span>
          {q + 1} / {items.length}
        </span>
        <span>{score} correct</span>
      </div>
      <div className="mt-4 flex justify-center">
        <SpeakButton text={item.right} label="Play the word" />
      </div>
      <div className="mx-auto mt-6 grid max-w-lg gap-3 sm:grid-cols-2">
        {item.options.map((opt) => (
          <Choice
            key={opt}
            state={
              !chosen
                ? "idle"
                : opt === item.right
                  ? "right"
                  : opt === chosen
                    ? "wrong"
                    : "dim"
            }
            onClick={() => {
              if (chosen) return;
              setChosen(opt);
              if (opt === item.right) setScore((s) => s + 1);
            }}
          >
            <span className="font-reading text-3xl">{opt}</span>
          </Choice>
        ))}
      </div>
      {chosen && (
        <div className="mt-6 flex justify-end">
          <Btn variant="primary" onClick={next}>
            {q + 1 >= items.length ? "Go to writing" : "Next"}{" "}
            <ArrowRight {...ICON} />
          </Btn>
        </div>
      )}
    </div>
  );
}

function WriteStep({
  rule,
  onFinish,
}: {
  rule: SpellingRule;
  onFinish: (score: number, total: number) => void;
}) {
  const make = () =>
    sample(
      rule.examples.map((w) => w.replace(/-/g, "")),
      5,
    );
  const [words, setWords] = useState(make);
  const [q, setQ] = useState(0);
  const [value, setValue] = useState("");
  const [checked, setChecked] = useState<null | boolean>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const word = words[q];

  useEffect(() => {
    if (!finished && word) {
      speak(word);
      input.current?.focus();
    }
  }, [word, finished]);

  if (finished) {
    return (
      <ResultPanel
        score={score}
        total={words.length}
        stars={starsFor(score, words.length)}
        note="Dictation score. Stars saved on this device"
      >
        <Btn
          onClick={() => {
            setWords(make());
            setQ(0);
            setScore(0);
            setValue("");
            setChecked(null);
            setFinished(false);
          }}
        >
          <RotateCcw {...ICON} /> Write again
        </Btn>
      </ResultPanel>
    );
  }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (checked !== null) {
      if (q + 1 >= words.length) {
        onFinish(score, words.length);
        setFinished(true);
        return;
      }
      setQ((v) => v + 1);
      setValue("");
      setChecked(null);
      return;
    }
    if (!value.trim()) return;
    const ok = value.trim().toLowerCase() === word.toLowerCase();
    setChecked(ok);
    if (ok) setScore((s) => s + 1);
  };

  return (
    <form onSubmit={submit}>
      <StepHeading
        title="Write it"
        text="Listen and type the word. Use the rule to decide the tricky part"
      />
      <div className="flex items-center justify-between font-mono text-xs tabular-nums text-muted-foreground">
        <span>
          {q + 1} / {words.length}
        </span>
        <span>{score} correct</span>
      </div>
      <div className="mt-4 flex justify-center">
        <SpeakButton text={word} label="Play the word" />
      </div>
      <div className="mx-auto mt-6 max-w-md">
        <label htmlFor="dictation" className="sr-only">
          Type the word
        </label>
        <input
          id="dictation"
          ref={input}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          readOnly={checked !== null}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          className={cn(
            "font-reading ruled w-full rounded-lg border bg-background px-4 py-3 text-center text-4xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            checked === null && "border-foreground/20",
            checked === true && "border-accent/60 bg-accent/10",
            checked === false && "border-destructive/50 bg-destructive/10",
          )}
        />
        {checked === false && (
          <p className="mt-3 text-center text-sm">
            <span className="text-muted-foreground">Correct spelling: </span>
            <span className="font-reading text-2xl">{word}</span>
          </p>
        )}
        <div className="mt-6 flex justify-center">
          <Btn variant="primary" type="submit">
            {checked === null
              ? "Check"
              : q + 1 >= words.length
                ? "See result"
                : "Next word"}
          </Btn>
        </div>
      </div>
    </form>
  );
}
