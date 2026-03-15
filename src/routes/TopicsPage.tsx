import { SubjectList } from "../components/subjects/SubjectList";

// EduSpace LMS – /topics (lista ämnen).

export function TopicsPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Ämnen
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Alla ämnen
        </h1>
        <p className="max-w-2xl text-sm text-slate-700">
          Just nu renderas ämnen från mock-data i frontend. Senare kopplar vi
          detta till PostgreSQL via API.
        </p>
      </header>

      <SubjectList />
    </div>
  );
}

