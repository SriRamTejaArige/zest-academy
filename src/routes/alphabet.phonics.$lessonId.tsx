import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  AlphabetShell,
  btnClass,
  Btn,
  PageHeader,
  Panel,
  Stars,
  Stepper,
  Tip,
  alphabetHead,
} from "@/components/alphabet/kit";
import {
  BlendStep,
  BuildStep,
  ListenQuiz,
  ReadStep,
  SoundsStep,
} from "@/components/alphabet/steps";
import { getLesson, lessonNeighbours } from "@/lib/alphabet/phonics-data";
import { useProgress } from "@/lib/alphabet/client";

export const Route = createFileRoute("/alphabet/phonics/$lessonId")({
  component: LessonPage,
  loader: ({ params }) => {
    const lesson = getLesson(params.lessonId);
    if (!lesson) throw notFound();
    return lesson;
  },
  head: ({ loaderData }) =>
    alphabetHead(
      loaderData
        ? `${loaderData.title}: unit ${loaderData.unit.number}`
        : "Phonics lesson",
    ),
});

type StepId = "sounds" | "blend" | "build" | "read" | "quiz";
const LABELS: Record<StepId, string> = {
  sounds: "Sounds",
  blend: "Blend",
  build: "Build",
  read: "Read",
  quiz: "Quiz",
};

function LessonPage() {
  const lesson = Route.useLoaderData();
  const { prev, next } = lessonNeighbours(lesson.id);
  const { progress, saveStars } = useProgress();
  const key = `phonics/${lesson.id}`;

  const steps = useMemo<StepId[]>(
    () =>
      lesson.sounds.length
        ? ["sounds", "blend", "build", "read", "quiz"]
        : ["blend", "build", "read", "quiz"],
    [lesson.sounds.length],
  );
  const [step, setStep] = useState(0);
  useEffect(() => setStep(0), [lesson.id]);
  const current = steps[step];

  return (
    <AlphabetShell>
      <PageHeader
        back={{
          to: "/alphabet/phonics",
          label: `Unit ${lesson.unit.number}: ${lesson.unit.title}`,
        }}
        title={lesson.title}
        meta={
          <span className="inline-flex items-center gap-3">
            Book {lesson.unit.book} · unit {lesson.unit.number} ·{" "}
            {lesson.words.length} words · {lesson.sentences.length} sentences
            {progress[key] ? <Stars value={progress[key]} /> : null}
          </span>
        }
      />
      <div className="mb-6">
        <Tip>{lesson.tip}</Tip>
      </div>

      <Stepper
        steps={steps.map((s) => LABELS[s])}
        current={step}
        onSelect={setStep}
      />

      <Panel className="min-h-[360px]">
        {current === "sounds" && <SoundsStep lesson={lesson} />}
        {current === "blend" && (
          <BlendStep key={lesson.id} words={lesson.words} />
        )}
        {current === "build" && (
          <BuildStep key={lesson.id} words={lesson.words} />
        )}
        {current === "read" && <ReadStep sentences={lesson.sentences} />}
        {current === "quiz" && (
          <ListenQuiz
            key={lesson.id}
            words={lesson.words}
            onFinish={(stars) => saveStars(key, stars)}
            after={
              next ? (
                <Link
                  to="/alphabet/phonics/$lessonId"
                  params={{ lessonId: next.id }}
                  className={btnClass("primary", "md")}
                >
                  Next lesson: {next.title} <ArrowRight strokeWidth={1.5} />
                </Link>
              ) : (
                <Link
                  to="/alphabet/phonics"
                  className={btnClass("primary", "md")}
                >
                  Back to the path
                </Link>
              )
            }
          />
        )}
      </Panel>

      <div className="mt-4 flex items-center justify-between gap-2">
        {step > 0 ? (
          <Btn variant="ghost" onClick={() => setStep((s) => s - 1)}>
            <ArrowLeft strokeWidth={1.5} /> {LABELS[steps[step - 1]]}
          </Btn>
        ) : prev ? (
          <Link
            to="/alphabet/phonics/$lessonId"
            params={{ lessonId: prev.id }}
            className={btnClass("ghost", "md")}
          >
            <ArrowLeft strokeWidth={1.5} /> {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {current !== "quiz" && (
          <Btn variant="primary" onClick={() => setStep((s) => s + 1)}>
            {LABELS[steps[step + 1]]} <ArrowRight strokeWidth={1.5} />
          </Btn>
        )}
      </div>
    </AlphabetShell>
  );
}
