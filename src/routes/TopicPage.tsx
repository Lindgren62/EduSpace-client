import { Link, useParams } from "react-router-dom";
import { getCategoriesByTopicSlug, getTopicBySlug } from "../mock/mockData";
import { SubjectDetail } from "../components/subjects/SubjectDetail";

// EduSpace LMS – /topics/:topicSlug (ämnesvy med kategorier och lektioner).

export function TopicPage() {
  const { topicSlug } = useParams();

  const topic = topicSlug ? getTopicBySlug(topicSlug) : undefined;
  const cats = topicSlug ? getCategoriesByTopicSlug(topicSlug) : [];

  if (!topicSlug || !topic) {
    return (
      <div className="space-y-4">
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Ämne
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Ämnet hittades inte
        </h1>
        <p className="text-sm text-slate-700">
          Kontrollera URL:en eller gå tillbaka till ämneslistan.
        </p>
        <Link
          to="/topics"
          className="inline-flex rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 hover:bg-slate-50"
        >
          Till ämnen
        </Link>
      </div>
    );
  }

  return <SubjectDetail topic={topic} categories={cats} />;
}

