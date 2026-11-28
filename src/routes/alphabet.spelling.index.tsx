import { createFileRoute } from "@tanstack/react-router";
import {
  AlphabetShell,
  PageHeader,
  RowLink,
  Stars,
  alphabetHead,
} from "@/components/alphabet/kit";
import { spellingRules } from "@/lib/alphabet/spelling-data";
import { useProgress } from "@/lib/alphabet/client";

export const Route = createFileRoute("/alphabet/spelling/")({
  component: SpellingHome,
  head: () =>
    alphabetHead(
      "Spelling rules",
      "26 English spelling rules in two levels, each with examples, exceptions, a listening check and dictation.",
    ),
});

const LEVELS = [
  {
    level: 1 as const,
    title: "Level 1",
    text: "The ten rules children meet first, while reading short words",
  },
  {
    level: 2 as const,
    title: "Level 2",
    text: "Vowel spellings, plurals and adding endings",
  },
];

function SpellingHome() {
  const { progress } = useProgress();
  const done = spellingRules.filter((r) => progress[`spelling/${r.id}`]).length;
  return (
    <AlphabetShell>
      <PageHeader
        title="Spelling rules"
        description="A list teaches the words on it; a rule covers every word that follows it. Each rule has examples, exceptions, a listening check and dictation"
        meta={`${spellingRules.length} rules · ${done} done`}
      />
      <div className="grid gap-x-10 lg:grid-cols-2">
        {LEVELS.map(({ level, title, text }) => (
          <section key={level} className="border-t border-foreground/10 py-6">
            <h2 className="text-lg font-medium">{title}</h2>
            <p className="mb-3 text-sm text-muted-foreground">{text}</p>
            <ol>
              {spellingRules
                .filter((r) => r.level === level)
                .map((r) => (
                  <li key={r.id}>
                    <RowLink
                      to="/alphabet/spelling/$ruleId"
                      params={{ ruleId: r.id }}
                      index={r.number}
                      title={r.title}
                      detail={r.examples.slice(0, 4).join(", ")}
                      right={
                        <Stars value={progress[`spelling/${r.id}`] ?? 0} />
                      }
                    />
                  </li>
                ))}
            </ol>
          </section>
        ))}
      </div>
    </AlphabetShell>
  );
}
