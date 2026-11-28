import { createFileRoute, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, RotateCcw, Volume2 } from "lucide-react";
import {
  AlphabetShell,
  Btn,
  Choice,
  PageHeader,
  Panel,
  ResultPanel,
  Tip,
  alphabetHead,
} from "@/components/alphabet/kit";
import {
  getSkill,
  pictures,
  type Picture,
  type SkillId,
} from "@/lib/alphabet/awareness-data";
import {
  sample,
  shuffle,
  speak,
  speakParts,
  starsFor,
  useProgress,
} from "@/lib/alphabet/client";

export const Route = createFileRoute("/alphabet/awareness/$skillId")({
  component: SkillPage,
  loader: ({ params }) => {
    const skill = getSkill(params.skillId);
    if (!skill) throw notFound();
    return skill;
  },
  head: ({ loaderData }) =>
    alphabetHead(
      `${loaderData?.title ?? "Listening game"}: phonemic awareness`,
    ),
});

const ROUNDS = 8;

type Question = {
  prompt: string;
  /** What is spoken when the question starts or "Play" is pressed */
  play: () => void;
  /** Picture shown above the options, if any */
  target?: Picture;
  options: { key: string; pic?: Picture; label?: string }[];
  answer: string;
};

const oneSyllable = pictures.filter((p) => p.rime);
const multi = pictures.filter((p) => p.parts.length > 1);
const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];

function makeQuestion(skill: SkillId): Question {
  switch (skill) {
    case "rhyme": {
      const families = oneSyllable.filter((p) =>
        oneSyllable.some((o) => o !== p && o.rime === p.rime),
      );
      const target = pick(families);
      const answer = pick(
        oneSyllable.filter((o) => o !== target && o.rime === target.rime),
      );
      const wrong = sample(
        oneSyllable.filter((o) => o.rime !== target.rime),
        2,
      );
      return {
        prompt: `Which one rhymes with ${target.word}?`,
        play: () => speak(`Which one rhymes with ${target.word}?`),
        target,
        options: shuffle([answer, ...wrong]).map((p) => ({
          key: p.word,
          pic: p,
        })),
        answer: answer.word,
      };
    }
    case "syllables": {
      const target = pick(Math.random() < 0.3 ? oneSyllable : multi);
      return {
        prompt: `Clap ${target.word}. How many claps?`,
        play: () => speakParts(target.parts),
        target,
        options: ["1", "2", "3", "4"].map((n) => ({ key: n, label: n })),
        answer: String(target.parts.length),
      };
    }
    case "syllable-blend": {
      const target = pick(multi);
      const wrong = sample(
        multi.filter((p) => p !== target),
        2,
      );
      return {
        prompt: "Listen to the parts. Which picture is it?",
        play: () => speakParts(target.parts),
        options: shuffle([target, ...wrong]).map((p) => ({
          key: p.word,
          pic: p,
        })),
        answer: target.word,
      };
    }
    case "first-sound":
    case "last-sound": {
      const field = skill === "first-sound" ? "first" : "last";
      const pool = oneSyllable.filter((p) =>
        oneSyllable.some((o) => o !== p && o[field] === p[field]),
      );
      const target = pick(pool);
      const answer = pick(
        oneSyllable.filter((o) => o !== target && o[field] === target[field]),
      );
      const wrong: Picture[] = [];
      for (const p of shuffle(oneSyllable)) {
        if (
          p[field] !== target[field] &&
          !wrong.some((w) => w[field] === p[field])
        )
          wrong.push(p);
        if (wrong.length === 2) break;
      }
      const where = skill === "first-sound" ? "starts" : "ends";
      return {
        prompt: `Which one ${where} with the same sound as ${target.word}?`,
        play: () =>
          speak(`Which one ${where} with the same sound as ${target.word}?`),
        target,
        options: shuffle([answer, ...wrong]).map((p) => ({
          key: p.word,
          pic: p,
        })),
        answer: answer.word,
      };
    }
    case "odd-one-out": {
      const pool = oneSyllable.filter((p) =>
        oneSyllable.some((o) => o !== p && o.first === p.first),
      );
      const a = pick(pool);
      const b = pick(oneSyllable.filter((o) => o !== a && o.first === a.first));
      const odd = pick(oneSyllable.filter((o) => o.first !== a.first));
      return {
        prompt: "Which one starts with a different sound?",
        play: () => speak("Which one starts with a different sound?"),
        options: shuffle([a, b, odd]).map((p) => ({ key: p.word, pic: p })),
        answer: odd.word,
      };
    }
    case "count-sounds": {
      const target = pick(oneSyllable);
      return {
        prompt: `Say ${target.word} slowly. How many sounds?`,
        play: () => speak(target.word, { rate: 0.55 }),
        target,
        options: ["2", "3", "4", "5"].map((n) => ({ key: n, label: n })),
        answer: String(target.sounds),
      };
    }
  }
}

function makeRound(skill: SkillId) {
  const qs: Question[] = [];
  let guard = 0;
  while (qs.length < ROUNDS && guard++ < 100) {
    const q = makeQuestion(skill);
    // Avoid asking about the same picture twice in one round
    if (
      !qs.some(
        (x) => x.answer === q.answer && x.target?.word === q.target?.word,
      )
    )
      qs.push(q);
  }
  return qs;
}

function SkillPage() {
  const skill = Route.useLoaderData();
  const { saveStars } = useProgress();
  const [round, setRound] = useState<Question[]>([]);
  const [q, setQ] = useState(0);
  const [score, setScore] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  // Questions are random, so build them after mount (server and client markup must match).
  useEffect(() => {
    setRound(makeRound(skill.id));
    setQ(0);
    setScore(0);
    setChosen(null);
    setFinished(false);
  }, [skill.id]);

  const current = round[q];
  useEffect(() => {
    if (current && !finished) current.play();
  }, [current, finished]);

  const restart = () => {
    setRound(makeRound(skill.id));
    setQ(0);
    setScore(0);
    setChosen(null);
    setFinished(false);
  };

  const next = () => {
    if (q + 1 >= round.length) {
      saveStars(`awareness/${skill.id}`, starsFor(score, round.length));
      setFinished(true);
      return;
    }
    setQ((v) => v + 1);
    setChosen(null);
  };

  return (
    <AlphabetShell>
      <PageHeader
        back={{ to: "/alphabet/awareness", label: "Phonemic awareness" }}
        title={skill.title}
        description={skill.summary}
      />
      <div className="mb-6">
        <Tip>{skill.howTo}</Tip>
      </div>
      <Panel className="min-h-[420px]">
        {!current ? null : finished ? (
          <ResultPanel
            score={score}
            total={round.length}
            stars={starsFor(score, round.length)}
          >
            <Btn onClick={restart}>
              <RotateCcw strokeWidth={1.5} /> Play again
            </Btn>
          </ResultPanel>
        ) : (
          <div>
            <div className="flex items-center justify-between font-mono text-xs tabular-nums text-muted-foreground">
              <span>
                {q + 1} / {round.length}
              </span>
              <span>{score} correct</span>
            </div>
            <h2 className="mt-4 text-center text-xl font-medium">
              {current.prompt}
            </h2>
            {current.target && (
              <div className="mt-6 flex flex-col items-center gap-1">
                <button
                  type="button"
                  onClick={() => speak(current.target!.word)}
                  className="text-8xl leading-none"
                  aria-label={`Hear ${current.target.word}`}
                >
                  <span aria-hidden>{current.target.pic}</span>
                </button>
                <span className="text-sm text-muted-foreground">
                  {current.target.word}
                </span>
              </div>
            )}
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <Btn onClick={current.play}>
                <Volume2 strokeWidth={1.5} /> Play again
              </Btn>
              {current.options.some((o) => o.pic) && (
                <Btn
                  variant="ghost"
                  onClick={() =>
                    current.options.forEach(
                      (o, i) => o.pic && speak(o.pic.word, { queue: i > 0 }),
                    )
                  }
                >
                  Hear the pictures
                </Btn>
              )}
            </div>
            <div
              className={`mx-auto mt-6 grid max-w-2xl gap-3 ${current.options.length === 4 ? "grid-cols-4" : "grid-cols-3"}`}
            >
              {current.options.map((o) => (
                <Choice
                  key={o.key}
                  state={
                    !chosen
                      ? "idle"
                      : o.key === current.answer
                        ? "right"
                        : o.key === chosen
                          ? "wrong"
                          : "dim"
                  }
                  onClick={() => {
                    if (chosen) return;
                    setChosen(o.key);
                    if (o.pic) speak(o.pic.word);
                    if (o.key === current.answer) setScore((s) => s + 1);
                  }}
                  className="flex-col p-4"
                >
                  {o.pic ? (
                    <>
                      <span
                        className="text-5xl leading-none md:text-6xl"
                        aria-hidden
                      >
                        {o.pic.pic}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {o.pic.word}
                      </span>
                    </>
                  ) : (
                    <span className="font-mono text-4xl tabular-nums">
                      {o.label}
                    </span>
                  )}
                </Choice>
              ))}
            </div>
            {chosen && (
              <div className="mt-6 flex justify-end">
                <Btn variant="primary" onClick={next}>
                  {q + 1 >= round.length ? "See result" : "Next"}{" "}
                  <ArrowRight strokeWidth={1.5} />
                </Btn>
              </div>
            )}
          </div>
        )}
      </Panel>
    </AlphabetShell>
  );
}
