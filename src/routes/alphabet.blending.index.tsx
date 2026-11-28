import { createFileRoute } from "@tanstack/react-router";
import {
  AlphabetShell,
  PageHeader,
  RowLink,
  Stars,
  alphabetHead,
} from "@/components/alphabet/kit";
import { blendUnits } from "@/lib/alphabet/catalog";
import { useProgress } from "@/lib/alphabet/client";

export const Route = createFileRoute("/alphabet/blending/")({
  component: BlendingHome,
  head: () =>
    alphabetHead(
      "Blending practice",
      "Nine units of words to sound out and blend, from short vowels to trigraphs.",
    ),
});

function BlendingHome() {
  const { progress } = useProgress();
  const total = new Set(
    blendUnits.flatMap((u) => u.lessons.flatMap((l) => l.words)),
  ).size;
  return (
    <AlphabetShell>
      <PageHeader
        title="Blending practice"
        description="Lines of words to sound out and blend. Tap a word to watch it light up sound by sound, then read the whole line aloud"
        meta={`${blendUnits.length} units · ${total} words`}
      />
      <ol className="divide-y divide-foreground/10 border-y border-foreground/10">
        {blendUnits.map((u, i) => {
          const words = new Set(u.lessons.flatMap((l) => l.words)).size;
          return (
            <li key={u.id}>
              <RowLink
                to="/alphabet/blending/$unitId"
                params={{ unitId: u.id }}
                index={i + 1}
                title={u.title}
                detail={`${u.summary} · ${words} words`}
                right={<Stars value={progress[`blending/${u.id}`] ?? 0} />}
              />
            </li>
          );
        })}
      </ol>
    </AlphabetShell>
  );
}
