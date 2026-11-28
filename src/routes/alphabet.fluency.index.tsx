import { createFileRoute } from "@tanstack/react-router";
import {
  AlphabetShell,
  PageHeader,
  RowLink,
  alphabetHead,
} from "@/components/alphabet/kit";
import { fluencyKits } from "@/lib/alphabet/catalog";
import { useFluencyHistory } from "@/lib/alphabet/client";

export const Route = createFileRoute("/alphabet/fluency/")({
  component: FluencyHome,
  head: () =>
    alphabetHead(
      "Fluency kits",
      "One-minute timed reading of CVC, digraph, blend and long vowel words, scored in words correct per minute.",
    ),
});

function FluencyHome() {
  const { all } = useFluencyHistory("");
  return (
    <AlphabetShell>
      <PageHeader
        title="Fluency kits"
        description="A one-minute timed read. The child reads aloud while a grown-up taps any word read wrongly. The score is words correct per minute, saved so you can see progress over weeks"
        meta={`${fluencyKits.length} kits`}
      />
      <ol className="divide-y divide-foreground/10 border-y border-foreground/10">
        {fluencyKits.map((k, i) => {
          const runs = all[k.id] ?? [];
          const best = runs.length
            ? Math.max(...runs.map((r) => r.wcpm))
            : null;
          const words = new Set(k.lessons.flatMap((l) => l.words)).size;
          return (
            <li key={k.id}>
              <RowLink
                to="/alphabet/fluency/$kitId"
                params={{ kitId: k.id }}
                index={i + 1}
                title={k.title}
                detail={`${k.summary} · ${words} words`}
                right={
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {best === null
                      ? "No reads yet"
                      : `Best ${best} wcpm · ${runs.length} reads`}
                  </span>
                }
              />
            </li>
          );
        })}
      </ol>
    </AlphabetShell>
  );
}
