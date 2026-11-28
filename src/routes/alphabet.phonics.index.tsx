import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import {
  AlphabetShell,
  btnClass,
  Btn,
  Meter,
  PageHeader,
  RowLink,
  Stars,
  alphabetHead,
} from "@/components/alphabet/kit";
import { units, allLessons } from "@/lib/alphabet/phonics-data";
import { useProgress } from "@/lib/alphabet/client";

export const Route = createFileRoute("/alphabet/phonics/")({
  component: PhonicsPath,
  head: () =>
    alphabetHead(
      "Phonics path",
      "A 17-unit phonics path in two books: letter sounds, CVC words, digraphs, blends, magic e, vowel teams, bossy r and long words.",
    ),
});

function PhonicsPath() {
  const { progress } = useProgress();
  const doneIds = new Set(
    allLessons.filter((l) => progress[`phonics/${l.id}`]).map((l) => l.id),
  );
  const next = allLessons.find((l) => !doneIds.has(l.id)) ?? allLessons[0];

  return (
    <AlphabetShell>
      <PageHeader
        title="Phonics path"
        description="Seventeen units in two books. Work through them in order: every lesson only uses sounds taught before it"
        meta={`${units.length} units · ${allLessons.length} lessons · ${doneIds.size} done`}
        actions={
          <Link
            to="/alphabet/phonics/$lessonId"
            params={{ lessonId: next.id }}
            className={btnClass("primary", "md")}
          >
            {doneIds.size ? "Continue" : "Start"}: {next.title}{" "}
            <ArrowRight strokeWidth={1.5} />
          </Link>
        }
      />

      {([1, 2] as const).map((book) => (
        <section key={book} id={`book-${book}`} className="scroll-mt-24 pt-6">
          <h2 className="border-b border-foreground/10 pb-3 text-2xl font-medium">
            Book {book}
            <span className="ml-3 text-base text-muted-foreground">
              {book === 1 ? "Sounds to reading" : "Long vowels to long words"}
            </span>
          </h2>
          <div className="mt-2 grid gap-x-10 lg:grid-cols-2">
            {units
              .filter((u) => u.book === book)
              .map((u) => {
                const unitDone = u.lessons.filter((l) =>
                  doneIds.has(l.id),
                ).length;
                return (
                  <div
                    key={u.id}
                    className="border-b border-foreground/10 py-6"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs tabular-nums text-muted-foreground">
                        Unit {u.number}
                      </span>
                      <h3 className="text-lg font-medium">{u.title}</h3>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {u.summary}
                    </p>
                    <div className="mt-3 flex items-center gap-3">
                      <Meter
                        value={(unitDone / u.lessons.length) * 100}
                        className="max-w-40"
                      />
                      <span className="font-mono text-xs tabular-nums text-muted-foreground">
                        {unitDone} / {u.lessons.length}
                      </span>
                    </div>
                    <ul className="mt-3">
                      {u.lessons.map((l) => {
                        const stars = progress[`phonics/${l.id}`] ?? 0;
                        return (
                          <li key={l.id}>
                            <RowLink
                              to="/alphabet/phonics/$lessonId"
                              params={{ lessonId: l.id }}
                              index={
                                stars ? (
                                  <Check
                                    className="ml-auto h-4 w-4 text-accent"
                                    strokeWidth={1.5}
                                  />
                                ) : (
                                  ""
                                )
                              }
                              title={l.title}
                              detail={l.words.slice(0, 6).join(", ")}
                              right={<Stars value={stars} />}
                            />
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
          </div>
        </section>
      ))}
    </AlphabetShell>
  );
}
