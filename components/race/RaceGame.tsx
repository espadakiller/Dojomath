"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { ArrowRight, Check, ChevronDown, CircleHelp, Flag, Pause, Play, RotateCcw, Timer, X } from "lucide-react";
import { LENGTH, result, review, startRace, submit, type Attempt, type Race } from "@/lib/race/engine";
import { subjects, type Subject } from "@/lib/race/types";
import RaceAccount, { SaveRace, type Player, type TrackedRun } from "./RaceAccount";
import Track from "./Track";
import styles from "./Race.module.css";

const animals = ["Lion", "Éléphant", "Zèbre", "Girafe", "Hippo", "Léopard"];

function Athlete({ index }: { index: number }) {
  return <span aria-hidden="true" className={styles.athlete} style={{ backgroundPosition: `${index % 3 * 50}% ${index < 3 ? 0 : 100}%` }} />;
}

export default function RaceGame() {
  const [animal, setAnimal] = useState(3);
  const [seconds, setSeconds] = useState(30);
  const [player, setPlayer] = useState<Player | null>(null);
  const [session, setSession] = useState<{ initial: Race; tracking: TrackedRun | null } | null>(null);
  const [help, setHelp] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  function start() {
    setHelp(false);
    setSession({
      initial: startRace(),
      tracking: player && { ...player, runId: crypto.randomUUID() },
    });
    dialog.current?.showModal();
  }
  function exit() {
    dialog.current?.close();
    setSession(null);
    setHelp(false);
  }
  return (
    <main className={styles.home}>
      <div className={styles.scene}>
        <div className={styles.intro}>
          <div className={styles.label}><Flag size={16} /> Maths au collège</div>
          <h1>La course <em>du dojo</em></h1>
          <p>Choisis ton animal et découvre ton niveau en 20 questions.</p>
        </div>
        <RaceAccount player={player} onChange={setPlayer} />
        <div className={styles.team} role="group" aria-label="Choisis ton animal">
          {animals.map((name, i) => <button key={name} type="button" aria-pressed={i === animal} onClick={() => setAnimal(i)}>
            <Athlete index={i} />
            <span className={styles.name}>{animal === i && <Check size={16} strokeWidth={3} />}{name}</span>
          </button>)}
        </div>
        <div className={styles.controls}>
          <label><Timer size={19} />
            <select aria-label="Temps par question" value={seconds} onChange={e => setSeconds(+e.target.value)}>
              {[15, 30, 60, 90].map(t => <option key={t} value={t}>{t} s par question</option>)}
            </select>
          </label>
          <button className={styles.primary} onClick={start}>Prendre le départ <ArrowRight size={22} /></button>
          <button className={styles.how} onClick={() => { setHelp(true); dialog.current?.showModal(); }}><CircleHelp size={19} /> Comment jouer ?</button>
        </div>
      </div>
      <dialog ref={dialog} className={styles.game} aria-label="La course du dojo"
        onCancel={event => { if (session && !help) event.preventDefault(); else exit(); }}>
        {help ? <div className={styles.overlay}>
          <section className={styles.sheet}>
            <button className={styles.close} aria-label="Fermer" onClick={exit}><X /></button>
            <h2>À tes marques !</h2>
            <p>Choisis le couloir de ta réponse en touchant un panneau ou avec les touches <b>1, 2, 3</b> ou les flèches.</p>
            <p>Tu peux changer de côté jusqu’à la fin du chrono. Pour avancer plus vite, appuie sur <b>Valider</b> ou sur <b>Entrée</b>.</p>
            <p>Les questions s’adaptent à tes réponses. Une question passée ou laissée sans réponse compte comme une erreur. Ta vitesse ne change pas ton niveau.</p>
            <button className={styles.primary} onClick={start}>C’est parti <ArrowRight /></button>
          </section>
        </div> : session && <Run {...session} animal={animal} seconds={seconds} exit={exit} />}
      </dialog>
    </main>
  );
}

type RunProps = { initial: Race; tracking: TrackedRun | null; animal: number; seconds: number; exit: () => void };
function Run({ initial, tracking, animal, seconds, exit }: RunProps) {
  const [race, setRace] = useState(initial);
  const [lane, setLane] = useState<number | null>(null);
  const [next, setNext] = useState<Race | null>(null);
  const [paused, setPaused] = useState(false);
  const [left, setLeft] = useState(seconds);
  const touched = useRef<number | null>(null);
  const elapsed = useRef(0);
  const confirm = useRef<HTMLButtonElement>(null);
  const done = race.attempts.length === LENGTH;
  const item = race.current;
  const feedback = next?.attempts.at(-1);

  function finish(choice: number | null) {
    if (paused || next || done) return;
    setNext(submit(race, choice));
    setLane(choice);
  }

  const expire = useEffectEvent(() => finish(lane));
  useEffect(() => {
    if (done || paused || next) return;
    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      elapsed.current += (now - last) / 1000;
      last = now;
      const t = Math.max(0, seconds - elapsed.current);
      setLeft(t);
      if (t <= 0) { clearInterval(timer); expire(); }
    }, 80);
    return () => clearInterval(timer);
  }, [seconds, paused, next, done]);

  useEffect(() => {
    if (!next || paused) return;
    const id = window.setTimeout(() => {
      elapsed.current = 0;
      setLeft(seconds);
      setRace(next);
      setLane(null);
      setNext(null);
    }, 1150);
    return () => clearTimeout(id);
  }, [next, paused, seconds]);

  const keyboard = useEffectEvent((event: KeyboardEvent) => {
    if (done || event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
    const key = event.key;
    if (key === "Escape" || key.toLowerCase() === "p") {
      event.preventDefault(); setPaused(!paused); return;
    }
    if (paused || next) return;
    if (/^[123]$/.test(key)) setLane(Number(key) - 1);
    else if (key === "ArrowLeft") setLane(Math.max(0, (lane ?? 1) - 1));
    else if (key === "ArrowRight") setLane(Math.min(2, (lane ?? 1) + 1));
    else if (key === "Enter" || key === " ") {
      if (event.target instanceof HTMLButtonElement && event.target !== confirm.current && event.target.matches(":focus-visible")) return;
      if (lane !== null) finish(lane);
    } else return;
    event.preventDefault();
    if (key.startsWith("Arrow") || /^[123]$/.test(key)) confirm.current?.focus({ preventScroll: true });
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => keyboard(e);
    const hide = () => { if (document.hidden && !done) setPaused(true); };
    window.addEventListener("keydown", onKey);
    document.addEventListener("visibilitychange", hide);
    return () => { window.removeEventListener("keydown", onKey); document.removeEventListener("visibilitychange", hide); };
  }, [done]);

  if (done) return <Results race={race} tracking={tracking} animal={animal} exit={exit} />;
  return (
    <div className={styles.field}>
      <div className={styles.landscape} />
      <Track animal={animal} selected={lane} paused={paused} crossing={!!next} success={!!feedback?.correct} />
      <div className={styles.hud} inert={paused}>
        <button className={styles.pause} aria-label="Pause" onClick={() => setPaused(true)}><Pause size={21} fill="currentColor" /></button>
        <div className={styles.problem} aria-live="polite" aria-atomic="true">
          <div className={styles.count}>Question {race.attempts.length + 1} / {LENGTH}</div>
          <div className={styles.steps} aria-hidden="true">{Array.from({ length: LENGTH }, (_, i) =>
            <i key={i} data-state={i === race.attempts.length ? "now" : !race.attempts[i] ? "later" : race.attempts[i].response === null ? "skip" : race.attempts[i].correct ? "yes" : "no"} />
          )}</div>
          <h2>{item.prompt}</h2>
        </div>
        <div className={styles.timer} data-urgent={left <= 5} role="timer" aria-label={`${Math.ceil(left)} secondes`}>
          <svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="25" pathLength="100" strokeDasharray={`${left / seconds * 100} 100`} /></svg>
          {Math.ceil(left)}
        </div>
        <div className={styles.lanes} role="group" aria-label="Choisis un couloir"
          onTouchStart={e => { touched.current = e.touches[0].clientX; }}
          onTouchEnd={e => {
            if (touched.current === null || next) return;
            const dx = e.changedTouches[0].clientX - touched.current;
            if (Math.abs(dx) > 32) { e.preventDefault(); setLane(Math.min(2, Math.max(0, (lane ?? 1) + Math.sign(dx)))); }
            touched.current = null;
          }}>
          {item.options.map((answer, i) =>
            <button key={item.id + i} type="button" aria-label={`Couloir ${i + 1}, ${answer}`} aria-pressed={lane === i} disabled={!!next} onClick={() => setLane(i)}
              data-mark={!next ? "" : answer === item.answer ? "right" : i === lane ? "wrong" : "other"}>
              <span className={styles.sign} data-size={answer.length > 12 ? "long" : answer.length > 7 ? "medium" : "short"}>
                <span className={styles.key}>{next && answer === item.answer ? <Check /> : next && i === lane ? <X /> : i + 1}</span>
                {answer}
              </span>
            </button>
          )}
        </div>
        <div className={styles.bottom}>
          {feedback ? <strong role="status">{feedback.correct ? "Bien joué !" : feedback.response === null ? "Question passée" : "Bonne réponse"}{!feedback.correct && " · " + item.answer}</strong>
            : <>
              <button onClick={() => finish(null)} className={styles.pass}>Passer</button>
              <span>{lane === null ? "Choisis ton couloir" : "Tu peux encore changer"}</span>
              <button ref={confirm} aria-disabled={lane === null} className={styles.validate} onClick={() => { if (lane !== null) finish(lane); }}>Valider <Check size={18} /></button>
            </>}
        </div>
      </div>
      {paused && <div className={styles.overlay}><section className={styles.sheet} role="dialog" aria-modal="true" aria-label="Pause">
        <h2>Petite pause</h2>
        <p>Choisis un couloir avec les doigts, la souris ou les touches 1, 2, 3. Valide ou attends la fin du chrono.</p>
        <button autoFocus className={styles.primary} onClick={() => setPaused(false)}><Play size={19} /> Reprendre</button>
        <button className={styles.quit} onClick={exit}>Quitter la course</button>
      </section></div>}
    </div>
  );
}

function Correction({ attempt, showGrade = false }: {
  attempt: Attempt & { number: number }; showGrade?: boolean;
}) {
  const { item, number, response } = attempt;
  return (
    <details className={styles.correction}>
      <summary>
        <span className={styles.qNumber}>Q{number}</span>
        <span>{showGrade && <b>{item.grade}e · </b>}{item.skill}</span>
        <ChevronDown size={18} aria-hidden="true" />
      </summary>
      <div>
        <p><strong>{item.prompt}</strong></p>
        <p>{response !== null && response !== item.answer && <>Ta réponse <s>{response}</s> · </>}
          Bonne réponse <b>{item.answer}</b></p>
        <p>{item.explanation}</p>
        <small>{item.id} · {item.format} · Difficulté {item.difficulty}/5 en {item.grade}e</small>
      </div>
    </details>
  );
}

function Results({ race, animal, tracking, exit }: Omit<RunProps, "initial" | "seconds"> & { race: Race }) {
  const { grade, count, hits, reason, low, high } = result(race);
  const { topics, skipped, successes } = review(race.attempts);
  return (
    <div className={styles.report}>
      <section className={styles.card}>
        <div className={styles.reportHead}>
          <Athlete index={animal} />
          <div>
            <p className={styles.count}>Bilan de ta course</p>
            <h2>{reason ? "Ton point de départ, le niveau" : "Ton niveau correspond à celui d’un élève de"} <em>{grade}<sup>e</sup></em></h2>
            <p><b>{hits} / {LENGTH}</b> {hits === 1 ? "bonne réponse" : "bonnes réponses"}
              {count < LENGTH && <> · {LENGTH - count} sans réponse, {count === LENGTH - 1 ? "comptée comme une erreur" : "comptées comme des erreurs"}</>}</p>
            {count === 0 ? <p>La 6e est le premier niveau du jeu. Sans réponse, on ne peut pas encore confirmer ton niveau. Essaie avec plus de temps.</p> :
              reason === "incomplete" ? <p>Avec moins de 15 réponses, ce niveau reste à confirmer. Essaie une course avec plus de temps.</p> :
              reason === "chance" ? <p>Ce niveau reste à confirmer. Reprends les notions ci-dessous, puis refais une course.</p> :
                <p>Estimation sur cette course{low !== high ? `, entre la ${low}e et la ${high}e` : ""}.</p>}
          </div>
          <button autoFocus className={styles.primary} onClick={exit}><RotateCcw size={18} /> Rejouer</button>
        </div>
        {tracking && <SaveRace tracking={tracking} attempts={race.attempts} />}

        <section className={styles.revisions} aria-label="Thèmes à revoir">
          <h3>{topics.length ? "Tes thèmes à revoir" : hits === LENGTH ? "Sans faute !" : "À reprendre"}</h3>
          {topics.length > 0 && <p>Ouvre une notion pour retrouver la question et son corrigé.</p>}
          {hits === LENGTH && <p>Tu as réussi les 20 questions de cette course.</p>}
          {topics.map(group => {
            const { domain, grade: year } = group[0].item;
            return (
              <section key={year + domain} className={styles.topic}>
                <h4><span>{year}<sup>e</sup></span> {subjects[domain]}
                  {group.length > 1 && <small>{group.length} erreurs</small>}
                </h4>
                {group.map(a => <Correction key={a.item.id} attempt={a} />)}
              </section>
            );
          })}
          {skipped.length > 0 && (
            <section className={styles.skipped}>
              <h4>Questions sans réponse ({skipped.length})</h4>
              <p>Essaie-les à ton rythme, sans chrono.</p>
              {skipped.map(a => <Correction key={a.item.id} attempt={a} showGrade />)}
            </section>
          )}
        </section>

        <details className={styles.more}>
          <summary>Résultats par domaine <ChevronDown size={18} /></summary>
          <div className={styles.breakdown}>{(Object.keys(subjects) as Subject[]).map(d => {
            const group = race.attempts.filter(a => a.item.domain === d);
            return <p key={d}>{subjects[d]} <b>{group.filter(a => a.correct).length}/{group.length}</b></p>;
          })}</div>
        </details>
        {hits > 0 && <details className={styles.more}>
          <summary>Tes réussites ({hits}) <ChevronDown size={18} /></summary>
          {successes.map(a => <Correction key={a.item.id} attempt={a} showGrade />)}
        </details>}
        <button className={styles.quit} onClick={exit}>Retour au départ</button>
      </section>
    </div>
  );
}
