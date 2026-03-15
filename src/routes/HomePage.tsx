import { Link } from "react-router-dom";
import { ApiStatusCard } from "../components/status/ApiStatusCard";
import { getFirstTopic } from "../mock/mockData";

// EduSpace LMS – startsida / översikt.

export function HomePage() {
  const firstTopic = getFirstTopic();

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Översikt
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Välkommen till EduSpace LMS
        </h1>
        <p className="max-w-2xl text-sm text-slate-700">
          EduSpace är en digital utbildningsplattform för yrkesutbildning. Här
          kommer vi bygga flöden för ämnen, lektioner och progress. Just nu
          fokuserar vi på navigation och grundlayout i en Graphite Minimalist-stil.
        </p>
      </header>

      <ApiStatusCard />

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Nästa steg
            </div>
            <p className="mt-1 text-sm text-slate-700">
              Gå till ämnen och välj en kurs för att se kategorier (mock-data).
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              to="/topics"
              className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 hover:bg-slate-50"
            >
              Visa alla ämnen
            </Link>
            {firstTopic ? (
              <Link
                to={`/topics/${firstTopic.slug}`}
                className="rounded-md bg-slate-900 px-3 py-2 text-sm text-white hover:bg-slate-800"
              >
                Gå till första ämnet
              </Link>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  );
}

