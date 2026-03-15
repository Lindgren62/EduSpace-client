import { useEffect, useState } from "react";
import { Activity, CheckCircle2, AlertTriangle } from "lucide-react";
import { Button } from "../../ui/button";

type HealthResponse = {
  ok: boolean;
  sessionId: string | null;
  app: string;
  error?: string;
  message?: string;
};

// EduSpace LMS – återanvändbar statuspanel för /api/health.

export function ApiStatusCard() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchHealth = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("/api/health", {
        credentials: "include"
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = (await res.json()) as HealthResponse;
      setHealth(data);
    } catch (err) {
      setError((err as Error).message);
      setHealth(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchHealth();
  }, []);

  return (
    <section className="rounded-xl border border-slate-200 bg-slate-50 p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-slate-700" />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              API-status
            </p>
          </div>

          {loading ? (
            <p className="mt-2 text-sm text-slate-700">
              Kontrollerar backend /api/health...
            </p>
          ) : error ? (
            <div className="mt-2 space-y-1 text-sm">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-900 ring-1 ring-amber-200">
                <AlertTriangle className="h-3.5 w-3.5" />
                <span>Kunde inte nå backend</span>
              </div>
              <p className="text-slate-700">
                Fel: <span className="font-mono text-xs">{error}</span>
              </p>
            </div>
          ) : health ? (
            <div className="mt-2 flex flex-col gap-1 text-sm text-slate-800">
              {health.ok ? (
                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-900 ring-1 ring-emerald-200">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Backend svarar</span>
                </div>
              ) : (
                <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-900 ring-1 ring-amber-200">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>Backend svarar (med varning)</span>
                </div>
              )}
              <p className="truncate">
                App:{" "}
                <span className="font-mono text-xs text-slate-700">
                  {health.app}
                </span>
              </p>
              {health.ok && health.sessionId ? (
                <p className="break-all">
                  Session ID:{" "}
                  <span className="font-mono text-xs text-slate-700">
                    {health.sessionId}
                  </span>
                </p>
              ) : null}
              {!health.ok && health.message ? (
                <p className="text-xs text-slate-700">
                  Meddelande:{" "}
                  <span className="font-mono text-[11px]">
                    {health.message}
                  </span>
                </p>
              ) : null}
            </div>
          ) : (
            <p className="mt-2 text-sm text-slate-700">
              Oväntat svar från backend.
            </p>
          )}
        </div>

        <div className="shrink-0">
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              void fetchHealth();
            }}
          >
            Testa igen
          </Button>
        </div>
      </div>
    </section>
  );
}

