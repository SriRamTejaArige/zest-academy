import { createFileRoute } from "@tanstack/react-router";
import {
  AlphabetShell,
  PageHeader,
  RowLink,
  Stars,
  alphabetHead,
} from "@/components/alphabet/kit";
import { skills, pictures } from "@/lib/alphabet/awareness-data";
import { useProgress } from "@/lib/alphabet/client";

export const Route = createFileRoute("/alphabet/awareness/")({
  component: AwarenessHome,
  head: () =>
    alphabetHead(
      "Phonemic awareness games",
      "Listening games for rhyme, syllables, first and last sounds and counting sounds, for children before they read.",
    ),
});

function AwarenessHome() {
  const { progress } = useProgress();
  return (
    <AlphabetShell>
      <PageHeader
        title="Phonemic awareness"
        description="Before letters, children need to hear the sounds inside words. These games use pictures and listening only, so they work before a child can read"
        meta={`${skills.length} games · ${pictures.length} pictures`}
      />
      <ol className="divide-y divide-foreground/10 border-y border-foreground/10">
        {skills.map((s, i) => (
          <li key={s.id}>
            <RowLink
              to="/alphabet/awareness/$skillId"
              params={{ skillId: s.id }}
              index={i + 1}
              title={s.title}
              detail={s.summary}
              right={<Stars value={progress[`awareness/${s.id}`] ?? 0} />}
            />
          </li>
        ))}
      </ol>
    </AlphabetShell>
  );
}
