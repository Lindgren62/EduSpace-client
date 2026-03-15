import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { Category, Lesson, getLessonsByCategoryId } from "../../mock/mockData";
import { useLessonProgress } from "../../context/lessonProgressContext";

type CategoryListProps = {
  categories: Category[];
};

// Visar kategorier och tillhörande lektioner för ett valt ämne.

export function CategoryList({ categories }: CategoryListProps) {
  const { isLessonCompleted } = useLessonProgress();
  if (categories.length === 0) {
    return (
      <div className="mt-4 rounded-lg bg-slate-50 p-4 text-sm text-slate-700">
        Inga kategorier ännu (mock-data).
      </div>
    );
  }

  return (
    <div className="mt-4 space-y-3">
      {categories.map((category) => {
        const lessonsForCategory: Lesson[] = getLessonsByCategoryId(
          category.id
        );

        return (
          <div
            key={category.id}
            className="rounded-xl border border-slate-200 bg-slate-50 p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-sm font-semibold text-slate-900">
                  {category.orderIndex}. {category.title}
                </div>
                <div className="mt-0.5 text-xs text-slate-600">
                  Estimerat: {category.estimatedMinutes ?? 20} min
                </div>
              </div>
              <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-slate-400">
                Kategori
              </div>
            </div>

            {lessonsForCategory.length === 0 ? (
              <div className="mt-3 rounded-lg border border-dashed border-slate-200 bg-white/60 px-3 py-2 text-xs text-slate-600">
                Inga lektioner ännu (mock-data).
              </div>
            ) : (
              <ul className="mt-3 space-y-2">
                {lessonsForCategory.map((lesson) => (
                  <li key={lesson.id}>
                    <Link
                      to={`/topics/${category.topicSlug}/lessons/${lesson.id}`}
                      className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2 hover:bg-slate-50"
                    >
                      <div>
                        <div className="text-sm font-medium text-slate-900">
                          {lesson.title}
                        </div>
                        {lesson.summary ? (
                          <p className="mt-0.5 text-xs text-slate-700">
                            {lesson.summary}
                          </p>
                        ) : null}
                      </div>
                      {isLessonCompleted(lesson.id) ? (
                        <div className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                          <CheckCircle2 className="h-3 w-3" />
                          <span>Klar</span>
                        </div>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}

