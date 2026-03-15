import { Link, useParams } from "react-router-dom";
import { lessons, getTopicBySlug } from "../mock/mockData";
import { LessonView } from "../components/lessons/LessonView";

// EduSpace LMS – /topics/:topicSlug/lessons/:lessonId (lektionsvy med quiz).

export function LessonPage() {
  const { topicSlug, lessonId } = useParams();

  const topic = topicSlug ? getTopicBySlug(topicSlug) : undefined;
  const lesson = lessons.find((l) => l.id === lessonId);

  if (!topicSlug || !lesson || !topic) {
    return (
      <div className="space-y-4">
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Lektion
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Lektionen hittades inte
        </h1>
        <p className="text-sm text-slate-700">
          Kontrollera URL:en eller gå tillbaka till ämnet.
        </p>
        <Link
          to={topicSlug ? `/topics/${topicSlug}` : "/topics"}
          className="inline-flex rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 hover:bg-slate-50"
        >
          Till ämnet
        </Link>
      </div>
    );
  }

  return (
    <LessonView topicTitle={topic.title} lesson={lesson} topicSlug={topicSlug} />
  );
}

