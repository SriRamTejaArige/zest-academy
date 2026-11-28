import { createFileRoute } from "@tanstack/react-router";
import {
  AlphabetShell,
  PageHeader,
  RowLink,
  Stars,
  alphabetHead,
} from "@/components/alphabet/kit";
import { sentenceSections, sentenceLessons } from "@/lib/alphabet/catalog";
import { useProgress } from "@/lib/alphabet/client";

export const Route = createFileRoute("/alphabet/sentences/")({
  component: SentencesHome,
  head: () =>
    alphabetHead(
      "Decodable sentences",
      "Decodable sentences sorted sound by sound, from CVC words to dge, each set with a sentence check.",
    ),
});

function SentencesHome() {
  const { progress } = useProgress();
  const total = sentenceLessons.reduce((n, l) => n + l.sentences.length, 0);
  return (
    <AlphabetShell>
      <PageHeader
        title="Decodable sentences"
        description="Every sentence uses only sounds taught up to that point, plus a few tricky words. Sets run sound by sound, from CVC words to dge"
        meta={`${sentenceLessons.length} sets · ${total} sentences`}
      />
      <div className="grid gap-x-10 lg:grid-cols-2">
        {sentenceSections.map((section) => (
          <section
            key={section.id}
            className="border-t border-foreground/10 py-6"
          >
            <h2 className="mb-2 text-lg font-medium">{section.title}</h2>
            <ul>
              {section.lessons.map((l) => (
                <li key={l.id}>
                  <RowLink
                    to="/alphabet/sentences/$lessonId"
                    params={{ lessonId: l.id }}
                    title={l.title}
                    detail={l.sentences[0]}
                    right={
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-xs tabular-nums text-muted-foreground">
                          {l.sentences.length}
                        </span>
                        <Stars value={progress[`sentences/${l.id}`] ?? 0} />
                      </span>
                    }
                  />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </AlphabetShell>
  );
}
