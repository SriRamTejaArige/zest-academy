import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  AlphabetShell,
  btnClass,
  Btn,
  PageHeader,
  Panel,
  Stepper,
  alphabetHead,
} from "@/components/alphabet/kit";
import { MissingWordStep, ReadStep } from "@/components/alphabet/steps";
import { sentenceLessons } from "@/lib/alphabet/catalog";
import { useProgress } from "@/lib/alphabet/client";

export const Route = createFileRoute("/alphabet/sentences/$lessonId")({
  component: SentenceSet,
  loader: ({ params }) => {
    const i = sentenceLessons.findIndex((l) => l.id === params.lessonId);
    if (i < 0) throw notFound();
    return {
      lesson: sentenceLessons[i],
      prev: sentenceLessons[i - 1],
      next: sentenceLessons[i + 1],
    };
  },
  head: ({ loaderData }) =>
    alphabetHead(
      `${loaderData?.lesson.title ?? "Sentences"}: decodable sentences`,
    ),
});

function SentenceSet() {
  const { lesson, prev, next } = Route.useLoaderData();
  const { saveStars } = useProgress();
  const [step, setStep] = useState(0);
  useEffect(() => setStep(0), [lesson.id]);

  return (
    <AlphabetShell>
      <PageHeader
        back={{ to: "/alphabet/sentences", label: "Decodable sentences" }}
        title={`${lesson.title} sentences`}
        description={
          lesson.sounds.length
            ? `Focus: ${lesson.sounds.map((s) => `${s.g} says ${s.sound}`).join(", ")}`
            : `Focus: ${lesson.unit.title.toLowerCase()}`
        }
        meta={`${lesson.sentences.length} sentences`}
      />
      <Stepper
        steps={["Read", "Sentence check"]}
        current={step}
        onSelect={setStep}
      />
      <Panel>
        {step === 0 ? (
          <>
            <ReadStep sentences={lesson.sentences} />
            <div className="mt-8 flex justify-end">
              <Btn variant="primary" onClick={() => setStep(1)}>
                Sentence check <ArrowRight strokeWidth={1.5} />
              </Btn>
            </div>
          </>
        ) : (
          <MissingWordStep
            key={lesson.id}
            lesson={lesson}
            onFinish={(s) => saveStars(`sentences/${lesson.id}`, s)}
          />
        )}
      </Panel>
      <div className="mt-4 flex justify-between">
        {prev ? (
          <Link
            to="/alphabet/sentences/$lessonId"
            params={{ lessonId: prev.id }}
            className={btnClass("ghost", "md")}
          >
            <ArrowLeft strokeWidth={1.5} /> {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            to="/alphabet/sentences/$lessonId"
            params={{ lessonId: next.id }}
            className={btnClass("ghost", "md")}
          >
            {next.title} <ArrowRight strokeWidth={1.5} />
          </Link>
        )}
      </div>
    </AlphabetShell>
  );
}
