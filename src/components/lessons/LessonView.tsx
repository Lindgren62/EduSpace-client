import { Link } from "react-router-dom";
import type { Lesson } from "../../mock/mockData";
import { getLessonDetail, getLessonQuiz } from "../../mock/lessonData";
import { QuizSection } from "./QuizSection";

type LessonViewProps = {
  topicTitle: string;
  lesson: Lesson;
  topicSlug: string;
};

// Lektionsvy med rubrik, brödtext, media-placeholder och quiz.

export function LessonView({ topicTitle, lesson, topicSlug }: LessonViewProps) {
  const detail = getLessonDetail(lesson.id);
  const questions = getLessonQuiz(lesson.id);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Lektion
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          {detail?.title ?? lesson.title}
        </h1>
        <p className="text-sm text-slate-600">
          Ämne:{" "}
          <span className="font-medium text-slate-800">{topicTitle}</span>
        </p>
      </header>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3">
            <p className="text-sm text-slate-700">
              {detail?.body ??
                lesson.summary ??
                "Här kommer en lektionsbeskrivning för den här delen av kursen."}
            </p>
          </div>
          <div className="hidden w-56 shrink-0 rounded-lg border border-dashed border-slate-200 bg-slate-50/80 p-3 text-center text-xs text-slate-500 sm:block">
            Media-yta (video/bild) för lektionen. Placeholder i nuläget.
          </div>
        </div>

        <div className="mt-4 block rounded-lg border border-dashed border-slate-200 bg-slate-50/80 p-3 text-center text-xs text-slate-500 sm:hidden">
          Media-yta (video/bild) för lektionen. Placeholder i nuläget.
        </div>

        <div className="mt-4 text-xs text-slate-500">
          <Link
            to={`/topics/${topicSlug}`}
            className="text-slate-700 underline-offset-2 hover:underline"
          >
            Tillbaka till ämnet
          </Link>
        </div>
      </section>

      <QuizSection lessonId={lesson.id} questions={questions} />
    </div>
  );
}

