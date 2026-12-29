"use client";

import { Check, Copy, Printer } from "lucide-react";
import { useEffect, useState } from "react";
import styles from "./Revisions.module.css";

export default function ShareLesson({ url }: { url: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");

  useEffect(() => {
    const closed = new Set<HTMLDetailsElement>();
    function reveal() {
      document.querySelectorAll<HTMLDetailsElement>("main article details:not([open])").forEach(item => {
        closed.add(item);
        item.open = true;
      });
    }
    function restore() {
      closed.forEach(item => { item.open = false; });
      closed.clear();
    }
    window.addEventListener("beforeprint", reveal);
    window.addEventListener("afterprint", restore);
    return () => {
      window.removeEventListener("beforeprint", reveal);
      window.removeEventListener("afterprint", restore);
    };
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <div className={styles.share}>
      <button onClick={copy} type="button" aria-live="polite">
        {status === "copied" ? <><Check size={17} /> Lien copié</> : <><Copy size={17} /> Copier le lien</>}
      </button>
      <button onClick={() => window.print()} type="button"><Printer size={17} /> Imprimer la fiche</button>
      {status === "manual" && <input readOnly aria-label="Lien à copier" onFocus={e => e.currentTarget.select()} value={url} />}
    </div>
  );
}
