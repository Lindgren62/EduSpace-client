import { useEffect, useState } from "react";
import {
  getLessonQuiz,
  type LessonQuizOption,
  type LessonQuizQuestion
} from "../../mock/lessonData";
import { Button } from "../../ui/button";
import { useLessonProgress } from "../../context/lessonProgressContext";
import { CheckCircle2 } from "lucide-react";

type QuizSectionProps = {
  lessonId: string;
  questions: LessonQuizQuestion[];
};

type AnswerState = {
  [questionId: string]: {
    selectedOptionId: string | null;
    isCorrect: boolean | null;
  };
};

// Enkel quizsektion för en lektion (mock-data, ingen backend ännu).
// Hämtar frågor från lessonData; renderar en knapp per svarsalternativ med option.text.

export function QuizSection({ lessonId, questions }: QuizSectionProps) {
  const { isLessonCompleted, markLessonCompleted } = useLessonProgress();
  const [answers, setAnswers] = useState<AnswerState>({});

  const questionsFromData = getLessonQuiz(lessonId);
  const quizQuestions =
    questionsFromData.length > 0 ? questionsFromData : questions;

  useEffect(() => {
    const allAnsweredCorrect =
      quizQuestions.length > 0 &&
      quizQuestions.every((q) => answers[q.id]?.isCorrect === true);

    if (allAnsweredCorrect) {
      markLessonCompleted(lessonId);
    }
  }, [answers, quizQuestions, lessonId, markLessonCompleted]);

  const completed = isLessonCompleted(lessonId);
  const anyAnswered = Object.values(answers).some(
    (a) => a.selectedOptionId !== null
  );

  if (quizQuestions.length === 0) {
    return (
      <div className="mt-4 rounded-lg border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
        Inga quizfrågor ännu för den här lektionen.
      </div>
    );
  }

  const handleAnswer = (
    question: LessonQuizQuestion,
    option: LessonQuizOption
  ) => {
    const isCorrect =
      typeof option.isCorrect === "boolean"
        ? option.isCorrect
        : option.id === question.correctOptionId;
    setAnswers((prev) => ({
      ...prev,
      [question.id]: {
        selectedOptionId: option.id,
        isCorrect
      }
    }));
  };

  return (
    <section className="mt-8 rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Quiz
          </div>
          <p className="mt-1 text-sm text-slate-700">
            Svara på frågorna nedan. Du får direkt feedback (rätt/fel).
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1">
          {completed ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              <span className="text-xs font-medium text-emerald-700">
                Status: Klarad lektion
              </span>
            </>
          ) : (
            <>
              <span className="h-2 w-2 rounded-full bg-slate-400" />
              <span className="text-xs font-medium text-slate-600">
                Status: Pågår
              </span>
            </>
          )}
        </div>
      </div>

      <div className="space-y-4">
        {quizQuestions.map((q, index) => {
          const answer = answers[q.id];
          const isAnswered = answer?.isCorrect !== null;

          return (
            <div
              key={q.id}
              className="rounded-lg border border-slate-200 bg-slate-50 p-4"
            >
              <p className="text-sm font-medium text-slate-900">
                {index + 1}. {q.question}
              </p>

              <div className="mt-3 flex flex-wrap gap-2" role="group">
                {q.options.map((opt) => {
                  const isSelected = answer?.selectedOptionId === opt.id;
                  const variant: "default" | "outline" =
                    isSelected && answer?.isCorrect === true ? "default" : "outline";

                  return (
                    <Button
                      key={opt.id}
                      type="button"
                      size="sm"
                      variant={variant}
                      disabled={isAnswered}
                      onClick={() => handleAnswer(q, opt)}
                    >
                      {opt.text}
                    </Button>
                  );
                })}
              </div>

              {answer?.isCorrect === true && (
                <p className="mt-3 text-xs font-medium text-emerald-700">
                  Rätt svar!
                  {q.explanation ? " Bra jobbat." : ""}
                </p>
              )}
              {answer?.isCorrect === false && (
                <p className="mt-3 text-xs font-medium text-rose-700">
                  Inte riktigt. Försök gärna igen i nästa genomgång.
                </p>
              )}
              {answer && q.explanation ? (
                <p className="mt-1 text-xs text-slate-700">
                  Förklaring: <span className="font-normal">{q.explanation}</span>
                </p>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}

