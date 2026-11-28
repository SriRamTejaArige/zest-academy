import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  AlphabetShell,
  btnClass,
  Btn,
  Meter,
  SpeakButton,
  WordUnits,
  alphabetHead,
} from "@/components/alphabet/kit";
import { useSoundOut } from "@/components/alphabet/steps";
import { courses } from "@/lib/alphabet/catalog";
import { units, allLessons } from "@/lib/alphabet/phonics-data";
import { useProgress } from "@/lib/alphabet/client";

export const Route = createFileRoute("/alphabet/")({
  component: AlphabetHome,
  head: () =>
    alphabetHead(
      "Phonics and spelling courses for ages 3 to 8",
      "Nine phonics courses: a 17-unit phonics path, blending, decodable sentences, 26 spelling rules, fluency kits, flashcards, a word bank and listening games.",
    ),
});

const DEMO_WORDS = [
  "ship",
  "frog",
  "cake",
  "light",
  "turtle",
  "rain",
  "bridge",
];

function AlphabetHome() {
  const { progress } = useProgress();
  const done = allLessons.filter((l) => progress[`phonics/${l.id}`]).length;
  const stars = Object.values(progress).reduce((a, b) => a + b, 0);
  const next = allLessons.find((l) => !progress[`phonics/${l.id}`]);

  const featured = courses.filter((c) => c.id.startsWith("phonics"));
  const others = courses.filter((c) => !c.id.startsWith("phonics"));

  return (
    <AlphabetShell>
      <section className="grid items-center gap-10 border-b border-foreground/10 pb-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h1 className="text-4xl font-medium tracking-tight md:text-5xl">
            Phonics and spelling for ages 3 to 8, from first sounds to long
            words
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">
            Nine courses that read every word aloud, let children blend and
            build words with sound tiles, and keep their stars on this device.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/alphabet/phonics/$lessonId"
              params={{ lessonId: next?.id ?? allLessons[0].id }}
              className={btnClass("primary", "lg")}
            >
              {done ? "Continue the phonics path" : "Start the phonics path"}{" "}
              <ArrowRight strokeWidth={1.5} />
            </Link>
            <a href="#courses" className={btnClass("quiet", "lg")}>
              See all nine courses
            </a>
          </div>
          {done > 0 && (
            <div className="mt-8 max-w-sm">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Phonics path</span>
                <span className="font-mono tabular-nums">
                  {done} / {allLessons.length} lessons · {stars} stars
                </span>
              </div>
              <Meter
                value={(done / allLessons.length) * 100}
                className="mt-2"
              />
            </div>
          )}
        </div>
        <LessonPreview />
      </section>

      <section id="courses" className="scroll-mt-24 pt-12">
        <h2 className="text-2xl font-medium">The phonics path</h2>
        <p className="mt-1 text-muted-foreground">
          Two books, 17 units. Each lesson: sounds, blending, building, reading
          and a quiz
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {featured.map((c) => {
            const book = c.id === "phonics-1" ? 1 : 2;
            const bookUnits = units.filter((u) => u.book === book);
            return (
              <Link
                key={c.id}
                to="/alphabet/phonics"
                hash={`book-${book}`}
                className="group rounded-xl border border-foreground/10 bg-card p-6 transition-colors hover:border-foreground/25"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl font-medium">{c.title}</h3>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    Ages {c.ages}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {c.summary}
                </p>
                <ol className="mt-5 space-y-1.5 text-sm">
                  {bookUnits.map((u) => (
                    <li key={u.id} className="flex gap-3">
                      <span className="w-6 shrink-0 text-right font-mono text-xs leading-5 tabular-nums text-muted-foreground">
                        {u.number}
                      </span>
                      <span>{u.title}</span>
                    </li>
                  ))}
                </ol>
                <div className="mt-5 font-mono text-xs tabular-nums text-muted-foreground">
                  {c.meta}
                </div>
              </Link>
            );
          })}
        </div>

        <h2 className="mt-14 text-2xl font-medium">Practice and reference</h2>
        <ul className="mt-4 divide-y divide-foreground/10 border-y border-foreground/10">
          {others.map((c) => (
            <li key={c.id}>
              <Link
                to={c.to}
                className="grid gap-1 px-2 py-5 transition-colors hover:bg-secondary/50 md:grid-cols-[220px_1fr_auto] md:items-center md:gap-6"
              >
                <span className="font-medium">{c.title}</span>
                <span className="text-sm text-muted-foreground">
                  {c.summary}
                </span>
                <span className="font-mono text-xs tabular-nums text-muted-foreground md:text-right">
                  {c.meta} ·{" "}
                  {c.ages === "Teachers" ? "For teachers" : `Ages ${c.ages}`}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </AlphabetShell>
  );
}

/** A working piece of a real lesson, shown in the hero. */
function LessonPreview() {
  const [i, setI] = useState(0);
  const word = DEMO_WORDS[i];
  const { active, run } = useSoundOut(word);
  return (
    <div className="rounded-xl border border-foreground/10 bg-card p-6 md:p-10">
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Sound it out</span>
        <span className="font-mono text-xs tabular-nums">
          {i + 1} / {DEMO_WORDS.length}
        </span>
      </div>
      <div className="ruled mt-8 pb-1 text-center">
        <WordUnits word={word} active={active} size="xl" />
      </div>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Each sound lights up in turn, then the word is read aloud. Shaded tiles
        are one sound
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Btn variant="primary" onClick={run}>
          Sound it out
        </Btn>
        <SpeakButton text={word} />
        <Btn
          variant="ghost"
          onClick={() => setI((v) => (v + 1) % DEMO_WORDS.length)}
        >
          Another word
        </Btn>
      </div>
    </div>
  );
}
