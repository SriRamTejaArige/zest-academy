import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AlphabetShell,
  PageHeader,
  alphabetHead,
} from "@/components/alphabet/kit";
import { units, wordCount } from "@/lib/alphabet/phonics-data";
import { speak } from "@/lib/alphabet/client";

export const Route = createFileRoute("/alphabet/word-bank")({
  component: WordBank,
  head: () =>
    alphabetHead(
      "Phonics word bank",
      "Every word in the Zest phonics course, sorted by sound and unit, searchable and read aloud.",
    ),
});

function WordBank() {
  const [query, setQuery] = useState("");
  const [unitId, setUnitId] = useState<string>("all");
  const q = query.trim().toLowerCase();

  const groups = useMemo(
    () =>
      units
        .filter((u) => unitId === "all" || u.id === unitId)
        .flatMap((u) =>
          u.lessons.map((l) => ({
            unit: u,
            lesson: l,
            words: l.words.filter((w) => !q || w.toLowerCase().includes(q)),
            hit:
              !q ||
              l.title.toLowerCase().includes(q) ||
              l.sounds.some((s) => s.g === q),
          })),
        )
        .map((g) =>
          q && g.hit && !g.words.length ? { ...g, words: g.lesson.words } : g,
        )
        .filter((g) => g.words.length),
    [q, unitId],
  );
  const shown = groups.reduce((n, g) => n + g.words.length, 0);

  return (
    <AlphabetShell>
      <PageHeader
        title="Word bank"
        description="Every word used in the course, sorted by the sound it practises. Tap a word to hear it. Search by word or by spelling, such as igh or dge"
        meta={`${wordCount} words · ${units.length} units`}
      />
      <div className="sticky top-16 z-10 -mx-4 mb-6 flex flex-col gap-3 border-b border-foreground/10 bg-background/95 px-4 py-3 backdrop-blur sm:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">Search</span>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            strokeWidth={1.5}
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            className="h-10 w-full rounded-md border border-foreground/15 bg-card pl-9 pr-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </label>
        <label>
          <span className="sr-only">Unit</span>
          <select
            value={unitId}
            onChange={(e) => setUnitId(e.target.value)}
            className="h-10 w-full rounded-md border border-foreground/15 bg-card px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-64"
          >
            <option value="all">All units</option>
            {units.map((u) => (
              <option key={u.id} value={u.id}>
                Unit {u.number}: {u.title}
              </option>
            ))}
          </select>
        </label>
        <span className="self-center font-mono text-xs tabular-nums text-muted-foreground">
          {shown} shown
        </span>
      </div>

      {groups.length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">
          No words match “{query}”
        </p>
      ) : (
        <div className="grid gap-x-10 md:grid-cols-2">
          {groups.map(({ unit, lesson, words }) => (
            <section
              key={lesson.id}
              className="border-t border-foreground/10 py-5"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-medium">{lesson.title}</h2>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  Unit {unit.number} · {words.length}
                </span>
              </div>
              <ul className="mt-3 flex flex-wrap gap-1">
                {words.map((w) => (
                  <li key={w}>
                    <button
                      type="button"
                      onClick={() => speak(w)}
                      className={cn(
                        "font-reading rounded-md px-2 py-1 text-xl transition-colors hover:bg-secondary",
                        q && w.toLowerCase().includes(q) && "bg-primary/15",
                      )}
                    >
                      {w}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </AlphabetShell>
  );
}
