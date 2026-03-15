import { NavLink } from "react-router-dom";
import {
  getCategoriesByTopicSlug,
  getTopicBySlug,
  topics
} from "../../mock/mockData";

type SidebarProps = {
  selectedTopicSlug?: string;
};

// EduSpace LMS – vänster sidomeny (Graphite Minimalist).

export function Sidebar({ selectedTopicSlug }: SidebarProps) {
  const selectedTopic = selectedTopicSlug
    ? getTopicBySlug(selectedTopicSlug)
    : undefined;
  const selectedCategories = selectedTopicSlug
    ? getCategoriesByTopicSlug(selectedTopicSlug)
    : [];

  return (
    <div className="h-[calc(100vh-64px-1rem)] overflow-hidden rounded-2xl bg-slate-900 text-slate-100 shadow-sm">
      <div className="h-full overflow-y-auto p-4">
        <div className="space-y-2">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            Ämnen
          </div>
          <div className="space-y-1">
            {topics.map((t) => (
              <NavLink
                key={t.slug}
                to={`/topics/${t.slug}`}
                className={({ isActive }) =>
                  [
                    "block rounded-lg px-3 py-2 text-sm transition-colors",
                    isActive
                      ? "bg-slate-800 text-white"
                      : "text-slate-200 hover:bg-slate-800/70 hover:text-white"
                  ].join(" ")
                }
              >
                <div className="font-medium">{t.title}</div>
                {t.description ? (
                  <div className="mt-0.5 line-clamp-2 text-xs text-slate-400">
                    {t.description}
                  </div>
                ) : null}
              </NavLink>
            ))}
          </div>
        </div>

        {selectedTopic ? (
          <div className="mt-6 space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              Kategorier – {selectedTopic.title}
            </div>
            {selectedCategories.length === 0 ? (
              <div className="rounded-lg border border-slate-800 bg-slate-950/30 px-3 py-2 text-xs text-slate-300">
                Inga kategorier ännu (mock-data).
              </div>
            ) : (
              <div className="space-y-1">
                {selectedCategories.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-lg border border-slate-800 bg-slate-950/30 px-3 py-2"
                  >
                    <div className="text-sm font-medium text-slate-100">
                      {c.orderIndex}. {c.title}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-400">
                      Estimerat: {c.estimatedMinutes ?? 20} min
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="mt-6 rounded-lg border border-slate-800 bg-slate-950/30 px-3 py-2 text-xs text-slate-300">
            Välj ett ämne för att se kategorier.
          </div>
        )}
      </div>
    </div>
  );
}

