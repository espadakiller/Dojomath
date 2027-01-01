"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Download } from "lucide-react";
import type { RaceSummary } from "@/lib/race/history";

type Props = {
  accountId: string;
  token: string;
  onLogout: () => void;
};

const dateLabel = new Intl.DateTimeFormat("fr-FR", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Europe/Paris",
});

function downloadReport(blob: Blob, run: RaceSummary, signal: AbortSignal) {
  const link = document.createElement("a");
  link.download = `dojomath-${run.createdAt.slice(0, 10)}-${run.runId.slice(0, 8)}.html`;
  link.href = URL.createObjectURL(blob);
  const revoke = () => {
    URL.revokeObjectURL(link.href);
    signal.removeEventListener("abort", revoke);
    window.clearTimeout(timer);
  };
  const timer = window.setTimeout(revoke, 1000);
  signal.addEventListener("abort", revoke, { once: true });
  link.click();
}

export default function AdminRaceReports({ accountId, token, onLogout }: Props) {
  const panelId = useId();
  const request = useRef<AbortController | null>(null);
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState<RaceSummary[] | null>(null);
  const [downloading, setDownloading] = useState("");
  const [error, setError] = useState("");

  useEffect(() => () => request.current?.abort(), []);

  async function load(run?: RaceSummary) {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    const { signal } = controller;
    setError("");
    setDownloading(run?.runId ?? "");
    const query = new URLSearchParams({ account: accountId });
    if (run) query.set("run", run.runId);

    try {
      const response = await fetch(`/api/admin/races?${query}`, {
        headers: { "x-dojomath-admin-token": token },
        cache: "no-store",
        redirect: "error",
        signal,
      });
      if (signal.aborted) return;
      if (response.status === 401 || response.status === 403) return onLogout();
      if (!response.ok) throw new Error();
      if (run) {
        const blob = await response.blob();
        if (!blob.size || !/^(text\/html|application\/octet-stream)(;|$)/i.test(blob.type)) {
          throw new Error();
        }
        if (!signal.aborted) downloadReport(blob, run, signal);
      } else {
        const result = await response.json();
        if (!result.ok || !Array.isArray(result.history)) throw new Error();
        if (!signal.aborted) setHistory(result.history);
      }
    } catch {
      if (!signal.aborted) {
        setError(run ? "Téléchargement impossible. Réessayez." : "Impossible de charger les bilans.");
      }
    } finally {
      if (!signal.aborted) setDownloading("");
    }
  }

  function toggle() {
    setOpen(!open);
    if (open) {
      request.current?.abort();
      setHistory(null);
    } else {
      void load();
    }
  }

  return (
    <div className="mt-2 text-sm text-[#645c58]">
      <button
        type="button"
        className="inline-flex min-h-9 items-center gap-1 font-semibold text-[#6f1022] hover:underline"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={panelId}
      >
        Bilans du jeu
        <ChevronDown size={16} aria-hidden className={open ? "rotate-180" : ""} />
      </button>
      <div id={panelId} hidden={!open} aria-live="polite">
        {open && !history && !error && <p>Chargement des bilans…</p>}
        {history?.length === 0 && <p>Aucune partie enregistrée.</p>}
        {history && history.length > 0 && (
          <ul className="max-h-80 divide-y divide-[#b88a3b]/25 overflow-y-auto rounded-xl border border-[#b88a3b]/25 bg-white px-3">
            {history.map((run) => (
              <li key={run.runId} className="py-3">
                <p className="font-semibold text-[#171313]">{run.firstName} {run.lastName}</p>
                <time dateTime={run.createdAt} className="text-xs">{dateLabel.format(new Date(run.createdAt))}</time>
                <p className="mt-1">
                  Niveau estimé {run.grade}ᵉ{run.fragile && " (à confirmer)"} · {run.hits}/20
                  {run.omitted > 0 && ` · ${run.omitted} sans réponse`}
                </p>
                <button
                  type="button"
                  disabled={!!downloading}
                  onClick={() => load(run)}
                  className="mt-1 inline-flex min-h-9 items-center gap-2 text-xs font-semibold text-[#6f1022] hover:underline disabled:opacity-50"
                >
                  <Download size={15} aria-hidden />
                  {downloading === run.runId ? "Téléchargement…" : "Télécharger le bilan (HTML)"}
                </button>
              </li>
            ))}
          </ul>
        )}
        {error && (
          <p>
            {error}{" "}
            {!history && <button type="button" className="underline" onClick={() => load()}>Réessayer</button>}
          </p>
        )}
      </div>
    </div>
  );
}
