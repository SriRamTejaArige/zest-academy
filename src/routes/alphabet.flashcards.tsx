import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { RotateCcw, Shuffle } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AlphabetShell,
  Btn,
  Meter,
  PageHeader,
  Panel,
  SpeakButton,
  WordUnits,
  alphabetHead,
} from "@/components/alphabet/kit";
import { decks } from "@/lib/alphabet/catalog";
import { shuffle, speak } from "@/lib/alphabet/client";

type Search = { deck?: string };

export const Route = createFileRoute("/alphabet/flashcards")({
  component: FlashcardsPage,
  validateSearch: (s: Record<string, unknown>): Search => ({
    deck: typeof s.deck === "string" ? s.deck : undefined,
  }),
  head: () =>
    alphabetHead(
      "Flashcards",
      "Phonics flashcards: sound cards, tricky words and a word deck for each of the 17 units.",
    ),
});

function FlashcardsPage() {
  const { deck: deckId } = Route.useSearch();
  const navigate = Route.useNavigate();
  const deck = decks.find((d) => d.id === deckId) ?? decks[0];

  return (
    <AlphabetShell>
      <PageHeader
        title="Flashcards"
        description="Say the card, flip it to check, then sort it. Cards marked again come back until they are known"
        meta={`${decks.length} decks · ${decks.reduce((n, d) => n + d.cards.length, 0)} cards`}
      />
      <div className="grid gap-6 lg:grid-cols-[260px_1fr] [&>*]:min-w-0">
        <nav aria-label="Decks" className="lg:max-h-[70vh] lg:overflow-y-auto">
          <ul className="flex gap-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
            {decks.map((d) => (
              <li key={d.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    navigate({ search: { deck: d.id }, replace: true })
                  }
                  aria-current={d.id === deck.id ? "true" : undefined}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors",
                    d.id === deck.id
                      ? "bg-secondary text-foreground shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--foreground)_10%,transparent)]"
                      : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
                  )}
                >
                  <span className="truncate">{d.title}</span>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {d.cards.length}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <DeckPlayer key={deck.id} deckId={deck.id} />
      </div>
    </AlphabetShell>
  );
}

function DeckPlayer({ deckId }: { deckId: string }) {
  const deck = decks.find((d) => d.id === deckId)!;
  const order = useMemo(() => deck.cards.map((_, i) => i), [deck]);
  const [queue, setQueue] = useState<number[]>(order);
  const [known, setKnown] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = deck.cards[queue[0]];

  useEffect(() => setFlipped(false), [queue]);

  const sort = (gotIt: boolean) => {
    setQueue(([head, ...rest]) => (gotIt ? rest : [...rest, head]));
    if (gotIt) setKnown((k) => k + 1);
  };
  const restart = (mix: boolean) => {
    setQueue(mix ? shuffle(order) : order);
    setKnown(0);
  };

  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-medium">{deck.title}</h2>
          <p className="text-sm text-muted-foreground">{deck.summary}</p>
        </div>
        <Btn size="sm" variant="ghost" onClick={() => restart(true)}>
          <Shuffle strokeWidth={1.5} /> Shuffle
        </Btn>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <Meter value={(known / deck.cards.length) * 100} />
        <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
          {known} / {deck.cards.length} known
        </span>
      </div>

      {card ? (
        <>
          <button
            type="button"
            onClick={() => {
              setFlipped((f) => !f);
              if (!flipped) speak(card.say);
            }}
            className="mt-6 grid min-h-[280px] w-full place-items-center rounded-xl border border-foreground/15 bg-background p-8 text-center shadow-[0_1px_0_color-mix(in_oklab,var(--foreground)_8%,transparent),0_8px_24px_-12px_color-mix(in_oklab,var(--foreground)_25%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={flipped ? "Show the front" : "Flip the card"}
          >
            {!flipped ? (
              <span className="font-reading text-6xl md:text-8xl">
                {card.front}
              </span>
            ) : card.units ? (
              <span className="flex flex-col items-center gap-4">
                <WordUnits word={card.front} size="xl" />
                <span className="text-sm text-muted-foreground">
                  Shaded tiles are one sound
                </span>
              </span>
            ) : (
              <span className="flex flex-col items-center gap-3">
                <span className="font-reading text-5xl md:text-6xl">
                  {card.front}
                </span>
                <span className="text-lg text-muted-foreground">
                  {card.back}
                </span>
              </span>
            )}
          </button>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <SpeakButton text={card.say} />
            {!flipped ? (
              <Btn onClick={() => setFlipped(true)}>Flip</Btn>
            ) : (
              <>
                <Btn onClick={() => sort(false)}>Again</Btn>
                <Btn variant="primary" onClick={() => sort(true)}>
                  Got it
                </Btn>
              </>
            )}
          </div>
          <p className="mt-3 text-center font-mono text-xs tabular-nums text-muted-foreground">
            {queue.length} left in this round
          </p>
        </>
      ) : (
        <div className="py-12 text-center">
          <h3 className="text-xl font-medium">Deck finished</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            All {deck.cards.length} cards sorted as known
          </p>
          <Btn className="mt-6" onClick={() => restart(true)}>
            <RotateCcw strokeWidth={1.5} /> Go again
          </Btn>
        </div>
      )}
    </Panel>
  );
}
