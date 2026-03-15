import { Link } from "react-router-dom";

// EduSpace LMS – toppbar med plats för logotyp.

export function Topbar() {
  return (
    <div className="w-full border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-3 py-3 sm:px-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-xs font-semibold text-white">
            {/* Logo placeholder */}
            ES
          </div>
          <div className="leading-tight">
            <Link to="/" className="text-sm font-semibold tracking-tight">
              EduSpace
            </Link>
            <div className="text-[11px] text-slate-500">
              Byggd för yrkesutbildning
            </div>
          </div>
        </div>

        <nav className="flex items-center gap-2 text-sm">
          <Link
            to="/"
            className="rounded-md px-3 py-2 text-slate-700 hover:bg-slate-100 hover:text-slate-900"
          >
            Översikt
          </Link>
          <Link
            to="/topics"
            className="rounded-md px-3 py-2 text-slate-700 hover:bg-slate-100 hover:text-slate-900"
          >
            Ämnen
          </Link>
        </nav>
      </div>
    </div>
  );
}

