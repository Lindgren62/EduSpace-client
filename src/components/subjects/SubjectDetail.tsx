import { Link } from "react-router-dom";
import { Category, Topic } from "../../mock/mockData";
import { CategoryList } from "./CategoryList";

type SubjectDetailProps = {
  topic: Topic;
  categories: Category[];
};

// Detaljvy för valt ämne: rubrik, beskrivning, kategorier och lektioner.

export function SubjectDetail({ topic, categories }: SubjectDetailProps) {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Ämne
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          {topic.title}
        </h1>
        {topic.description ? (
          <p className="max-w-2xl text-sm text-slate-700">{topic.description}</p>
        ) : null}
      </header>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Kategorier
            </div>
            <p className="mt-1 text-sm text-slate-700">
              Kategorier och lektioner visas från mock-data (förberett för API
              senare).
            </p>
          </div>
          <Link
            to="/topics"
            className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 hover:bg-slate-50"
          >
            Alla ämnen
          </Link>
        </div>

        <CategoryList categories={categories} />
      </section>
    </div>
  );
}

