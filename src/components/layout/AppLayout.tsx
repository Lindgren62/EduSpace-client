import { Outlet, useParams } from "react-router-dom";
import { Sidebar } from "../navigation/Sidebar";
import { Topbar } from "../navigation/Topbar";

// EduSpace LMS – gemensam layout (Topbar + Sidebar + main).

export function AppLayout() {
  const { topicSlug } = useParams();

  return (
    <div className="min-h-screen w-full overflow-hidden bg-slate-50 text-slate-900">
      <Topbar />
      <div className="mx-auto flex w-full max-w-[1400px] gap-0 px-3 pb-6 pt-4 sm:px-4">
        <aside className="hidden w-72 shrink-0 md:block">
          <Sidebar selectedTopicSlug={topicSlug} />
        </aside>

        <main className="min-w-0 flex-1">
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="p-5 sm:p-7">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

