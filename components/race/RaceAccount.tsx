"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import localFont from "next/font/local";
import { ArrowRight, Check, LogOut, X } from "lucide-react";
import type { PublicAccount } from "@/lib/accounts";
import { LENGTH, type Attempt } from "@/lib/race/engine";
import type { RaceSummary } from "@/lib/race/history";
import styles from "./RaceAccount.module.css";

const pencil = localFont({ src: "../../app/fonts/caveat-latin-600-normal.woff2", weight: "600" });

export type Player = { accountId: string; firstName: string; lastName: string };
export type TrackedRun = Player & { runId: string };
type AccountProps = { player: Player | null; onChange: (player: Player | null) => void };

async function request<T>(url: string, method = "GET", data?: object): Promise<T> {
  const response = await fetch(url, {
    method,
    cache: "no-store",
    headers: data ? { "Content-Type": "application/json" } : undefined,
    body: data ? JSON.stringify(data) : undefined,
    keepalive: url === "/api/races" && method === "POST",
  });
  const result = await response.json();
  if (!response.ok || !result.ok) throw new Error(result.message || "Réessaie dans un instant.");
  return result;
}

function errorMessage(error: unknown) {
  return error instanceof Error && !(error instanceof TypeError || error instanceof SyntaxError)
    ? error.message
    : "Connexion au serveur impossible. Réessaie dans un instant.";
}

export default function RaceAccount({ player, onChange }: AccountProps) {
  const [account, setAccount] = useState<PublicAccount | null>();
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let current = true;
    request<{ account: PublicAccount | null }>("/api/accounts")
      .then(data => { if (current) setAccount(data.account); })
      .catch(() => { if (current) setAccount(null); });
    return () => { current = false; };
  }, []);

  function close() {
    panel.current?.close();
    setOpen(false);
  }

  return <>
    <button className={`${styles.note} ${pencil.className}`} type="button" aria-haspopup="dialog"
      disabled={account === undefined} onClick={() => { setOpen(true); panel.current?.showModal(); }}>
      <svg className={styles.scribble} viewBox="0 0 220 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M5 8Q104 0 213 6L216 91Q126 98 6 94L5 8Z" fill="#fff9df" />
        <path d="M13 4Q146 3 216 9L213 95Q93 91 4 97Q9 39 3 7L42 9" opacity=".58" />
        <path d="M21 7 11 19M32 6 24 16M191 94 204 82M201 94 214 81" opacity=".48" />
      </svg>
      {account
        ? <><strong>Ma progression</strong><span>{player ? `Suivi activé · ${player.firstName}` : "Activer mon suivi"}</span></>
        : <><strong>Connecte-toi</strong><span>pour suivre ta progression</span></>}
    </button>
    <dialog ref={panel} className={styles.panel} aria-label="Ma progression" onClose={() => setOpen(false)}>
      {open && <>
        <button type="button" className={styles.close} aria-label="Fermer" onClick={close}><X size={20} /></button>
        {account
          ? <Profile account={account} player={player} onChange={onChange} close={close}
              onLogout={() => { onChange(null); setAccount(null); close(); }} />
          : <SignIn onLogin={setAccount} close={close} />}
      </>}
    </dialog>
  </>;
}

function Names({ person }: { person?: Pick<Player, "firstName" | "lastName"> }) {
  return <div className={styles.names}>
    <label>Prénom<input name="firstName" required autoComplete={person ? "off" : "given-name"}
      maxLength={80} pattern=".*\S.*" defaultValue={person?.firstName} /></label>
    <label>Nom<input name="lastName" required autoComplete={person ? "off" : "family-name"}
      maxLength={80} pattern=".*\S.*" defaultValue={person?.lastName} /></label>
  </div>;
}

function SignIn({ onLogin, close }: { onLogin: (account: PublicAccount) => void; close: () => void }) {
  const [creating, setCreating] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setError("");
    try {
      const result = await request<{ account: PublicAccount }>("/api/accounts", creating ? "POST" : "PUT", data);
      onLogin(result.account);
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  }

  return <>
    <h2>{creating ? "Créer un compte" : "Se connecter"}</h2>
    <p>{creating ? "Si tu es mineur, demande à un parent de créer le compte avec toi." : "Utilise ton compte DojoMath pour retrouver tes courses."}</p>
    <form onSubmit={submit}>
      {creating && <Names />}
      <label>Adresse e-mail<input name="email" type="email" required autoComplete="email" maxLength={254} /></label>
      <label>Mot de passe{creating && " (8 caractères minimum)"}
        <input type="password" name="password" required minLength={creating ? 8 : 1} maxLength={128}
          autoComplete={creating ? "new-password" : "current-password"} />
      </label>
      {error && <p role="alert">{error}</p>}
      <button type="submit" className={styles.action} disabled={busy}>
        {busy ? "Un instant…" : creating ? "Créer mon compte" : "Me connecter"} <ArrowRight size={18} />
      </button>
    </form>
    <button type="button" disabled={busy} className={styles.link} onClick={() => { setCreating(!creating); setError(""); }}>
      {creating ? "J’ai déjà un compte" : "Créer un compte"}
    </button>
    <button type="button" className={styles.link} onClick={close}>Jouer sans compte</button>
  </>;
}

type ProfileProps = AccountProps & { account: PublicAccount; close: () => void; onLogout: () => void };

function Profile({ account, player, onChange, close, onLogout }: ProfileProps) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function activate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    onChange({
      accountId: account.id,
      firstName: String(data.get("firstName")).trim(),
      lastName: String(data.get("lastName")).trim(),
    });
    close();
  }

  async function signOut() {
    setBusy(true);
    try {
      await request("/api/accounts", "DELETE");
      onLogout();
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  }

  return <>
    <h2>Ma progression</h2>
    <div className={styles.identity}>
      <span>{account.firstName} {account.lastName}</span>
      <button type="button" onClick={signOut} disabled={busy}><LogOut size={15} /> Se déconnecter</button>
    </div>
    {error && <p role="alert">{error}</p>}
    {player ? <>
      <p className={styles.active}><Check size={18} /> Suivi activé · {player.firstName} {player.lastName}</p>
      <button type="button" className={styles.link} onClick={() => onChange(null)}>Arrêter le suivi ou changer d’élève</button>
    </> : <form onSubmit={activate}>
      <h3>Qui va jouer ?</h3>
      <Names person={account} />
      <p>Pour chaque course terminée sur cette page, DojoMath enregistre le nom, le prénom, les réponses et le bilan de l’élève. Le professeur reçoit un rapport privé, qui peut être conservé sur le Google Drive de DojoMath.</p>
      <label className={styles.consent}>
        <input type="checkbox" required />
        Je suis parent, responsable légal ou élève majeur et j’accepte ce suivi.
      </label>
      <button className={styles.action} type="submit" disabled={busy}>Activer le suivi <Check size={18} /></button>
      <button type="button" className={styles.link} onClick={close}>Jouer sans suivi</button>
    </form>}
    <History accountId={account.id} />
  </>;
}

function History({ accountId }: { accountId: string }) {
  const [history, setHistory] = useState<RaceSummary[]>();
  const [error, setError] = useState("");

  useEffect(() => {
    let current = true;
    request<{ accountId: string; history: RaceSummary[] }>("/api/races")
      .then(data => {
        if (!current) return;
        if (data.accountId !== accountId) throw new Error("Le compte a changé. Recharge la page.");
        setHistory(data.history);
      })
      .catch(err => { if (current) setError(errorMessage(err)); });
    return () => { current = false; };
  }, [accountId]);

  return <section className={styles.history}>
    <h3>Mes dernières courses</h3>
    {error ? <p role="alert">{error}</p> : !history ? <p>Chargement…</p> : history.length === 0 ?
      <p>Aucune course enregistrée pour le moment.</p> :
      <ol>{history.map(run => <li key={run.runId}>
        <span><b>{run.firstName} {run.lastName}</b>
          <small>{new Date(run.createdAt).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" })}</small>
        </span>
        <span>{run.grade}<sup>e</sup>{run.fragile && <small>À confirmer</small>}</span>
        <span><b>{run.hits}/{LENGTH}</b>{run.omitted > 0 && <small>{run.omitted} sans réponse</small>}</span>
      </li>)}</ol>}
  </section>;
}

export function SaveRace({ tracking, attempts }: { tracking: TrackedRun; attempts: Attempt[] }) {
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    // Defer one tick so a Strict Mode remount doesn't start two uploads.
    const timer = window.setTimeout(() => {
      request("/api/races", "POST", {
        ...tracking,
        consent: true,
        answers: attempts.map(({ item, response }) => ({ id: item.id, response })),
      }).then(() => setSaved(true)).catch(err => setError(errorMessage(err)));
    }, 0);
    return () => clearTimeout(timer);
  }, [tracking, attempts, retry]);

  return <div className={styles.saved} role="status">
    {error ? <>Enregistrement non confirmé. {error} <button type="button" onClick={() => {
      setError("");
      setRetry(retry + 1);
    }}>Réessayer</button></> :
      saved ? <><Check size={18} /> Course enregistrée pour {tracking.firstName}.</> : "Enregistrement de ta course…"}
  </div>;
}
