import { Link } from "react-router-dom";
import { topics } from "../../mock/mockData";

// Lista över ämnen i Graphite Minimalist-stil.

export function SubjectList() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {topics.map((t) => (
        <Link
          key={t.slug}
          to={`/topics/${t.slug}`}
          className="group rounded-xl border border-slate-200 bg-white p-5 hover:bg-slate-50"
        >
          <div className="text-sm font-semibold text-slate-900 group-hover:text-slate-950">
            {t.title}
          </div>
          {t.description ? (
            <div className="mt-1 text-sm text-slate-700">{t.description}</div>
          ) : (
            <div className="mt-1 text-sm text-slate-600">
              Ingen beskrivning ännu.
            </div>
          )}
          <div className="mt-3 text-xs font-medium text-slate-500">
            Öppna ämne →
          </div>
        </Link>
      ))}
    </div>
  );
}

