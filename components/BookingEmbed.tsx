"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Coins,
  CreditCard,
  LogOut,
  RefreshCw,
  ShieldCheck,
  User,
  Video,
  XCircle,
} from "lucide-react";

import styles from "./BookingEmbed.module.css";
import { getAccountName, type PublicAccount } from "@/lib/accounts";
import {
  bookingPlanRules,
  bookingsOverlap,
  formatDateLabel,
  getSlotsForPlan,
  type BookingRecord,
} from "@/lib/booking";
import { pricingPlans, type PlanId } from "@/lib/pricing";

const levels = [
  "6e",
  "5e",
  "4e",
  "3e",
  "Remise à niveau",
];

type AccountResponse =
  | { ok: true; account: PublicAccount | null; message?: string }
  | { ok: false; message: string };

type BookingResponse =
  | { ok: true; booking: BookingRecord; account: PublicAccount }
  | { ok: false; message: string };

type ChangeBookingResponse =
  | { ok: true; booking: BookingRecord }
  | { ok: false; message: string };

type OccupiedSlot = {
  id: string;
  date: string;
  time: string;
  durationHours?: number;
};

function getPlan(planId: PlanId) {
  return pricingPlans.find((plan) => plan.id === planId) ?? pricingPlans[0];
}

function getPaymentHref(planHref: string, account: PublicAccount, planId: PlanId) {
  const url = new URL(planHref);
  url.searchParams.set("client_reference_id", `${account.id}_${planId}`);
  url.searchParams.set("prefilled_email", account.email);
  return url.toString();
}

function getBookingStatusLabel(status: BookingRecord["status"]) {
  const labels = {
    pending: "En attente",
    confirmed: "Confirmée",
    reschedule_requested: "Déplacement demandé",
    cancel_requested: "Annulation demandée",
    cancelled: "Annulée",
  } satisfies Record<BookingRecord["status"], string>;

  return labels[status];
}

const daysPerPage = 6;

type ApiFailure = { ok: false; message: string };

async function apiRequest<T extends { ok: boolean }>(
  input: string,
  init?: RequestInit,
  fallbackMessage = "Le service est momentanément indisponible. Réessayez dans quelques instants.",
): Promise<T | ApiFailure> {
  try {
    const response = await fetch(input, init);
    const data = (await response.json().catch(() => null)) as T | null;

    if (!data || typeof data !== "object" || !("ok" in data)) {
      return { ok: false, message: fallbackMessage };
    }

    return data;
  } catch {
    return { ok: false, message: fallbackMessage };
  }
}

export default function BookingEmbed({ initialPlan, initialLevel = "3e", initialTopic = "", days, availability }: {
  initialPlan: PlanId;
  initialLevel?: string;
  initialTopic?: string;
  days: string[];
  availability?: Record<string, Record<string, string[]>>;
}) {
  function firstDate(plan: PlanId) {
    return days.find(day => availability?.[plan]?.[day]?.length) ??
      days.find(day => getSlotsForPlan(plan, day).length) ?? days[0];
  }
  const [account, setAccount] = useState<PublicAccount | null>(null);
  const [authMode, setAuthMode] = useState<"signup" | "login">("signup");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedPlanId, setSelectedPlanId] = useState<PlanId>(initialPlan);
  const [selectedDate, setSelectedDate] = useState(() =>
    firstDate(initialPlan),
  );
  const [selectedSlot, setSelectedSlot] = useState("");
  const [dayPage, setDayPage] = useState(() => Math.floor(days.indexOf(selectedDate) / daysPerPage));
  const [studentName, setStudentName] = useState("");
  const [level, setLevel] = useState(initialLevel);
  const [topic, setTopic] = useState(initialTopic);
  const [notes, setNotes] = useState("");
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [occupiedSlots, setOccupiedSlots] = useState<OccupiedSlot[] | null>(null);
  const [reschedulingBookingId, setReschedulingBookingId] = useState<
    string | null
  >(null);
  const [cancellingBookingId, setCancellingBookingId] = useState<string | null>(
    null,
  );
  const [cancellationReason, setCancellationReason] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  const [authNotice, setAuthNotice] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [changeStatus, setChangeStatus] = useState<{
    bookingId: string;
    message: string;
    type: "success" | "error";
  } | null>(null);

  const selectedPlan = getPlan(selectedPlanId);
  const selectedRule = bookingPlanRules[selectedPlanId];
  const reschedulingBooking =
    bookings.find((booking) => booking.id === reschedulingBookingId) ?? null;
  const availableSlots = getSlotsForPlan(selectedPlanId, selectedDate);
  const totalDayPages = Math.max(1, Math.ceil(days.length / daysPerPage));
  const displayedDays = days.slice(
    dayPage * daysPerPage,
    dayPage * daysPerPage + daysPerPage,
  );
  const hasEnoughTokens = (account?.tokens ?? 0) >= selectedRule.durationHours;
  const paymentHref = account
    ? getPaymentHref(selectedPlan.stripeHref, account, selectedPlanId)
    : "";
  async function loadBookings() {
    const data = await apiRequest<{
      ok: boolean;
      message?: string;
      bookings?: BookingRecord[];
      occupiedSlots?: OccupiedSlot[];
    }>("/api/bookings", { cache: "no-store" });

    if (!data.ok) {
      setStatus("error");
      setMessage(data.message ?? "Impossible de charger les réservations.");
      return;
    }

    setBookings(data.bookings ?? []);
    setOccupiedSlots(data.occupiedSlots ?? []);
  }

  useEffect(() => {
    let active = true;

    async function loadAccount() {
      const data = await apiRequest<AccountResponse>("/api/accounts", {
        cache: "no-store",
      });

      if (!active) {
        return;
      }

      if (!data.ok) {
        setStatus("error");
        setAuthNotice({ type: "error", message: data.message });
        return;
      }

      setAccount(data.account);
      if (data.account) {
        setFirstName(data.account.firstName);
        setLastName(data.account.lastName);
        setEmail(data.account.email);
        void loadBookings();
      }
    }

    void loadAccount();

    return () => {
      active = false;
    };
  }, []);

  function selectPlan(planId: PlanId) {
    setSelectedPlanId(planId);
    const date = firstDate(planId);
    setSelectedDate(date);
    setSelectedSlot("");
    setDayPage(Math.floor(days.indexOf(date) / daysPerPage));
  }

  async function submitAccount() {
    setStatus("loading");
    setMessage("");
    setAuthNotice(null);

    const data = await apiRequest<AccountResponse>("/api/accounts", {
      method: authMode === "signup" ? "POST" : "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstName, lastName, email, password }),
    });

    if (!data.ok || !data.account) {
      setStatus("error");
      setMessage(data.ok ? "Compte introuvable." : data.message);
      setAuthNotice({
        type: "error",
        message: data.ok ? "Compte introuvable." : data.message,
      });
      return;
    }

    setAccount(data.account);
    void loadBookings();
    setStatus("success");
    setAuthNotice({
      type: "success",
      message:
        data.message ??
        (authMode === "signup"
          ? "Compte créé. Un email de confirmation vient d'être envoyé."
          : "Connexion réussie. Vous êtes bien connecté."),
    });
    setMessage("");
  }

  async function logout() {
    const data = await apiRequest<{ ok: boolean; message?: string }>(
      "/api/accounts",
      { method: "DELETE" },
    );

    if (!data.ok) {
      setAuthNotice({
        type: "error",
        message: data.message ?? "La déconnexion a échoué.",
      });
      return;
    }

    setAccount(null);
    setOccupiedSlots(null);
    setReschedulingBookingId(null);
    setSelectedSlot("");
    setBookings([]);
    setPassword("");
    setStatus("idle");
    setMessage("");
    setAuthNotice(null);
  }

  async function submitBooking() {
    if (!account) {
      setStatus("error");
      setMessage("Créez un compte avant de réserver.");
      return;
    }

    setStatus("loading");
    setMessage("");

    const data = await apiRequest<BookingResponse>("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        planId: selectedPlanId,
        date: selectedDate,
        time: selectedSlot,
        studentName,
        level,
        topic,
        notes,
      }),
    });

    if (!data.ok) {
      setStatus("error");
      setMessage(data.message);
      return;
    }

    setAccount(data.account);
    setBookings((current) => [data.booking, ...current]);
    setOccupiedSlots((current) => [
      { id: data.booking.id, date: data.booking.date, time: data.booking.time, durationHours: data.booking.durationHours },
      ...(current ?? []),
    ]);
    setStatus("success");
    setMessage("Créneau réservé. Le crédit d'heures a été débité du compte.");
    setSelectedSlot("");
    setTopic("");
    setNotes("");
  }

  function startReschedule(booking: BookingRecord) {
    setSelectedPlanId(booking.planId);
    setSelectedDate(booking.date);
    setSelectedSlot("");
    setDayPage(
      Math.max(0, Math.floor(days.indexOf(booking.date) / daysPerPage)),
    );
    setReschedulingBookingId(booking.id);
    setCancellingBookingId(null);
    setCancellationReason("");
    setChangeStatus(null);
    setMessage(
      "Choisissez un nouveau créneau disponible dans le calendrier, puis confirmez le déplacement.",
    );
  }

  async function submitReschedule() {
    if (!reschedulingBooking || !selectedSlot) {
      setStatus("error");
      setMessage("Choisissez un nouveau créneau pour déplacer le cours.");
      return;
    }

    setStatus("loading");
    setMessage("");
    setChangeStatus(null);

    const data = await apiRequest<ChangeBookingResponse>("/api/bookings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        bookingId: reschedulingBooking.id,
        action: "reschedule",
        date: selectedDate,
        time: selectedSlot,
      }),
    });

    if (!data.ok) {
      setStatus("error");
      setMessage(data.message);
      return;
    }

    setBookings((current) =>
      current.map((booking) =>
        booking.id === data.booking.id ? data.booking : booking,
      ),
    );
    setOccupiedSlots((current) => [
      { id: data.booking.id, date: data.booking.date, time: data.booking.time, durationHours: data.booking.durationHours },
      ...(current ?? []).filter((slot) => slot.id !== data.booking.id),
    ]);
    setReschedulingBookingId(null);
    setSelectedSlot("");
    setStatus("success");
    setMessage("Cours déplacé. Le nouveau créneau est bien réservé.");
  }

  async function requestBookingCancellation(bookingId: string) {
    const requestMessage = cancellationReason.trim();

    if (requestMessage.length < 3) {
      setChangeStatus({
        bookingId,
        type: "error",
        message: "Indiquez brièvement la raison de l'annulation.",
      });
      return;
    }

    setStatus("loading");
    setChangeStatus(null);

    const data = await apiRequest<ChangeBookingResponse>("/api/bookings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        bookingId,
        action: "cancel",
        message: requestMessage,
      }),
    });

    if (!data.ok) {
      setStatus("error");
      setChangeStatus({
        bookingId,
        type: "error",
        message: data.message,
      });
      return;
    }

    setBookings((current) =>
      current.map((booking) =>
        booking.id === data.booking.id ? data.booking : booking,
      ),
    );
    setCancellingBookingId(null);
    setCancellationReason("");
    setStatus("success");
    setChangeStatus({
      bookingId,
      type: "success",
      message: "Demande envoyée. Elle sera traitée rapidement.",
    });
  }

  const canCreateAccount =
    email.trim() &&
    password.trim() &&
    (authMode === "login" || (firstName.trim() && lastName.trim())) &&
    status !== "loading";
  const isSlotTaken = (time: string) =>
    occupiedSlots === null
      ? !availability?.[selectedPlanId]?.[selectedDate]?.includes(time)
      : occupiedSlots.some(
      (slot) =>
        slot.id !== reschedulingBookingId &&
        bookingsOverlap({ ...slot, durationHours: slot.durationHours ?? 1 }, {
          date: selectedDate, time, durationHours: selectedRule.durationHours,
        }),
    );

  const freeSlots = availableSlots.filter(time => !isSlotTaken(time));
  const canSubmit =
    account &&
    !reschedulingBooking &&
    hasEnoughTokens &&
    selectedSlot && freeSlots.includes(selectedSlot) &&
    studentName.trim() &&
    level &&
    topic.trim() &&
    status !== "loading";
  const canReschedule = Boolean(
    reschedulingBooking &&
    selectedSlot && freeSlots.includes(selectedSlot) &&
    status !== "loading" &&
    (selectedDate !== reschedulingBooking.date ||
      selectedSlot !== reschedulingBooking.time),
  );
  const steps = [
    { id: "creneau", label: "Créneau", done: !!selectedSlot && freeSlots.includes(selectedSlot) },
    { id: "compte", label: "Compte", done: !!account },
    { id: "credit", label: "Crédit", done: hasEnoughTokens || !!reschedulingBooking },
    { id: "confirmation", label: "Détails", done: !!reschedulingBooking || Boolean(studentName.trim() && level && topic.trim()) },
  ];
  const currentStep = steps.find(step => !step.done);

  return (
    <div className={styles.booking} data-connected={!!account}>
      <nav className={styles.progress} aria-label="Étapes de réservation">
        {steps.map((step, index) => (
          <a
            key={step.id}
            href={`#${step.id}`}
            data-done={step.done}
            aria-current={currentStep === step ? "step" : undefined}
          >
            <span>{step.done ? <Check size={17} aria-label="Terminé" /> : index + 1}</span>
            {step.label}
          </a>
        ))}
      </nav>
      <div className="mb-5 grid items-start gap-5 lg:grid-cols-2">
        <section id="creneau" className={styles.card}>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className={styles.icon}><CalendarDays size={21} /></span>
              <h2 className={styles.title}>Calendrier</h2>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={dayPage === 0}
                onClick={() => setDayPage((current) => Math.max(current - 1, 0))}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-(--metal)/35 bg-(--paper) text-(color:--accent) disabled:opacity-40"
                aria-label="Semaine précédente"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                disabled={dayPage >= totalDayPages - 1}
                onClick={() =>
                  setDayPage((current) =>
                    Math.min(current + 1, totalDayPages - 1),
                  )
                }
                className="flex h-10 w-10 items-center justify-center rounded-full border border-(--metal)/35 bg-(--paper) text-(color:--accent) disabled:opacity-40"
                aria-label="Semaine suivante"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <label className="mb-4 block text-sm font-semibold">
            Formule de cours
            <select className="mt-2 block w-full rounded-xl border border-(--metal)/40 bg-white p-3 text-base" value={selectedPlanId} disabled={Boolean(reschedulingBooking)} onChange={event => selectPlan(event.target.value as PlanId)}>
              {pricingPlans.map(plan => <option key={plan.id} value={plan.id}>{plan.title} · {plan.price} · {plan.duration}</option>)}
            </select>
          </label>
          <div className="grid grid-cols-3 gap-2">
            {displayedDays.map((day) => {
              const hasSlots = getSlotsForPlan(selectedPlanId, day).length > 0;
              const active = selectedDate === day;

              return (
                <button
                  key={day}
                  type="button"
                  aria-pressed={active}
                  disabled={!hasSlots}
                  onClick={() => {
                    setSelectedDate(day);
                    setSelectedSlot("");
                  }}
                  className={`min-h-12 rounded-xl border px-1 py-2 text-left transition ${
                    active
                      ? "border-(--accent) bg-(--accent) text-white"
                      : "border-(--metal)/25 bg-(--paper) text-[#171313] hover:border-(--metal)/70"
                  } disabled:cursor-not-allowed disabled:opacity-35`}
                >
                  <span className="block text-xs font-semibold sm:text-sm">
                    {formatDateLabel(day, "short")}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#171313]">
              <Clock size={17} />
              {formatDateLabel(selectedDate, "long")} · {freeSlots.length}{" "}
              créneau{freeSlots.length > 1 ? "x" : ""}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {freeSlots.length === 0 && (
                <p className="col-span-full text-sm" role="status">
                  {!availability && occupiedSlots === null ? "Impossible de vérifier les disponibilités." : "Aucun horaire libre ce jour. Essayez une autre date."} <Link className="underline" href="/contact">Contacter le professeur</Link>
                </p>
              )}
              {freeSlots.map((slot) => {
                const active = selectedSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedSlot(slot)}
                    className={styles.slot}
                  >
                    <span>{slot}</span>
                    {active ? <Check size={18} /> : <small>{selectedRule.durationHours} h</small>}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section id="compte" className={`${styles.card} ${styles.account}`}>
          <div className="mb-5 flex items-center gap-3">
            <div className={styles.icon}>
              <User size={22} />
            </div>
            <div>
              <h2 className={styles.title}>
                Compte DojoMath
              </h2>
              <p className="mt-1 text-sm text-[#645c58]">
                {account ? "Votre solde et vos cours sont liés à ce compte." : "Créez un compte ou retrouvez vos heures et vos cours."}
              </p>
            </div>
          </div>

          {account && (
            <div className="rounded-[1.2rem] border border-(--accent)/20 bg-white/80 p-5 text-[#171313]">
              <div className="mb-4 inline-flex min-h-9 items-center gap-2 rounded-full bg-(--accent) px-4 text-xs font-semibold uppercase tracking-[0.14em] text-white">
                <Check size={16} />
                Connecté
              </div>
              <h3 className="text-2xl font-semibold tracking-[-0.04em]">
                {getAccountName(account)}
              </h3>
              <p className="mt-1 text-sm text-[#645c58]">{account.email}</p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-(--accent)/15 bg-white/70 px-4 py-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-(color:--accent)">
                    Solde
                  </p>
                  <p className="mt-1 text-lg font-semibold text-[#171313]">
                    {account.tokens} h
                  </p>
                </div>
                <div className="rounded-xl border border-(--accent)/15 bg-white/70 px-4 py-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-(color:--accent)">
                    Statut
                  </p>
                  <p className="mt-1 text-lg font-semibold text-[#171313]">
                    Session active
                  </p>
                </div>
              </div>

              {authNotice && (
                <p
                  className={`mt-4 rounded-xl border px-4 py-3 text-sm font-semibold ${
                    authNotice.type === "error"
                      ? "border-[#d14f72]/25 bg-[#fff4f5] text-[#89132a]"
                      : "border-(--accent)/20 bg-white/70 text-(color:--accent)"
                  }`}
                >
                  {authNotice.message}
                </p>
              )}

              <button
                type="button"
                onClick={logout}
                className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-(--accent)/25 bg-white/70 px-5 text-sm font-semibold text-(color:--accent) transition hover:border-(--accent)"
              >
                <LogOut size={16} />
                Déconnexion
              </button>
            </div>
          )}

          {!account && (
            <>
              <div className={styles.tabs}>
                {(["signup", "login"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      setAuthMode(mode);
                      setMessage("");
                      setAuthNotice(null);
                    }}
                    aria-pressed={authMode === mode}
                  >
                    {mode === "signup" ? "Créer un compte" : "Se connecter"}
                  </button>
                ))}
              </div>

              {authMode === "signup" && (
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-[#171313]">
                      Prénom
                    </span>
                    <input
                      type="text"
                      autoComplete="given-name"
                      maxLength={80}
                      value={firstName}
                      onChange={(event) => setFirstName(event.target.value)}
                      className="w-full rounded-xl border border-(--metal)/25 bg-(--paper) px-4 py-3 text-[#171313] outline-none transition placeholder:text-[#645c58]/60 focus:border-(--accent)"
                      placeholder="Prénom"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-[#171313]">
                      Nom
                    </span>
                    <input
                      type="text"
                      autoComplete="family-name"
                      maxLength={80}
                      value={lastName}
                      onChange={(event) => setLastName(event.target.value)}
                      className="w-full rounded-xl border border-(--metal)/25 bg-(--paper) px-4 py-3 text-[#171313] outline-none transition placeholder:text-[#645c58]/60 focus:border-(--accent)"
                      placeholder="Nom"
                    />
                  </label>
                </div>
              )}

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-[#171313]">
                    Email
                  </span>
                  <input
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    maxLength={254}
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="w-full rounded-xl border border-(--metal)/25 bg-(--paper) px-4 py-3 text-[#171313] outline-none transition placeholder:text-[#645c58]/60 focus:border-(--accent)"
                    placeholder="parent@email.fr"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-[#171313]">
                    Mot de passe
                  </span>
                  <input
                    type="password"
                    autoComplete={
                      authMode === "signup" ? "new-password" : "current-password"
                    }
                    minLength={8}
                    maxLength={128}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="w-full rounded-xl border border-(--metal)/25 bg-(--paper) px-4 py-3 text-[#171313] outline-none transition placeholder:text-[#645c58]/60 focus:border-(--accent)"
                    placeholder="8 caractères minimum"
                  />
                </label>
              </div>

              {authNotice && (
                <p
                  className={`mt-4 rounded-xl border px-4 py-3 text-sm font-semibold ${
                    authNotice.type === "error"
                      ? "border-[#d14f72]/25 bg-[#fff4f5] text-[#89132a]"
                      : "border-(--accent)/20 bg-(--tint) text-(color:--accent)"
                  }`}
                >
                  {authNotice.message}
                </p>
              )}

              <div className="mt-5">
                <button
                  type="button"
                  disabled={!canCreateAccount}
                  onClick={submitAccount}
                  className={styles.action}
                >
                  <Check size={18} />
                  {authMode === "signup" ? "Créer le compte" : "Se connecter"}
                </button>
              </div>
            </>
          )}
        </section>

      </div>
      <div className={styles.finish} data-history={bookings.length > 0}>
        <section id="credit" className={styles.card}>
          <div className="mb-5 flex items-center gap-3">
            <div className={styles.icon}>
              <Coins size={22} />
            </div>
            <div>
              <h2 className={styles.title}>
                Crédit d&apos;heures
              </h2>
              <p className="mt-1 text-sm text-[#645c58]">
                Une heure achetée permet de réserver une heure de cours.
              </p>
            </div>
          </div>

          <p className="font-semibold">{selectedPlan.title} · {selectedPlan.price}</p>
          <p className="mt-1 text-sm">{selectedPlan.description}</p>
          <div className="mt-5">
            {account ? (
              <a
                href={paymentHref}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.action}
              >
                <CreditCard size={18} />
                Payer la formule {selectedPlan.title}
              </a>
            ) : (
              <button
                type="button"
                disabled
                className={styles.action}
              >
                <ShieldCheck size={18} />
                Connectez-vous pour payer
              </button>
            )}
          </div>
          <p className="mt-3 text-sm leading-6 text-[#645c58]">
            Dès que Stripe confirme le paiement, les heures sont ajoutées à votre compte. Vous pouvez ensuite confirmer votre créneau.
          </p>
        </section>
        <section id="confirmation" className={styles.card}>
          <div className="mb-5 flex items-center gap-3">
            <div className={styles.icon}>
              <CalendarDays size={22} />
            </div>
            <div>
              <h2 className={styles.title}>
                Réservation
              </h2>
              <p className="mt-1 text-sm text-[#645c58]">
                {selectedSlot
                  ? `${formatDateLabel(selectedDate, "long")} à ${selectedSlot}`
                  : "Choisissez un créneau pour finaliser."}
              </p>
            </div>
          </div>

          {reschedulingBooking && (
            <div className="mb-5 rounded-[1.15rem] border border-(--accent)/20 bg-(--tint) p-4">
              <p className="text-sm font-semibold text-(color:--accent)">
                Déplacement en cours
              </p>
              <p className="mt-1 text-sm leading-6 text-[#645c58]">
                Cours de {reschedulingBooking.studentName} prévu le{" "}
                {formatDateLabel(reschedulingBooking.date, "long")} à{" "}
                {reschedulingBooking.time}. Choisissez un nouveau créneau libre
                dans le calendrier.
              </p>
              <button
                type="button"
                onClick={() => {
                  setReschedulingBookingId(null);
                  setSelectedSlot("");
                  setMessage("");
                }}
                className="mt-3 inline-flex min-h-9 items-center justify-center rounded-full border border-(--accent)/25 bg-white px-4 text-xs font-semibold text-(color:--accent)"
              >
                Annuler le déplacement
              </button>
            </div>
          )}

          <div className="mb-5 grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-(--metal)/25 bg-(--paper) px-2 py-3 text-[.8rem] sm:px-4 sm:text-base">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-(color:--accent)">
                Formule
              </p>
              <p className="mt-1 font-semibold text-[#171313]">{selectedPlan.title}</p>
            </div>
            <div className="rounded-xl border border-(--metal)/25 bg-(--paper) px-2 py-3 text-[.8rem] sm:px-4 sm:text-base">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-(color:--accent)">
                Durée
              </p>
              <p className="mt-1 font-semibold text-[#171313]">
                {selectedRule.durationHours} h
              </p>
            </div>
            <div className="rounded-xl border border-(--metal)/25 bg-(--paper) px-2 py-3 text-[.8rem] sm:px-4 sm:text-base">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-(color:--accent)">
                Solde
              </p>
              <p className="mt-1 font-semibold text-[#171313]">
                {account?.tokens ?? 0} h
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#171313]">
                Élève
              </span>
              <input
                type="text"
                autoComplete="off"
                maxLength={80}
                value={studentName}
                onChange={(event) => setStudentName(event.target.value)}
                className="w-full rounded-xl border border-(--metal)/25 bg-(--paper) px-4 py-3 text-[#171313] outline-none transition placeholder:text-[#645c58]/60 focus:border-(--accent)"
                placeholder="Nom de l'élève"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#171313]">
                Niveau
              </span>
              <select
                value={level}
                onChange={(event) => setLevel(event.target.value)}
                className="w-full rounded-xl border border-(--metal)/25 bg-(--paper) px-4 py-3 text-[#171313] outline-none transition focus:border-(--accent)"
              >
                {levels.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>

          <label className="mt-4 block">
            <span className="mb-2 block text-sm font-semibold text-[#171313]">
              Objectif du cours
            </span>
            <input
              type="text"
              maxLength={160}
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
              className="w-full rounded-xl border border-(--metal)/25 bg-(--paper) px-4 py-3 text-[#171313] outline-none transition placeholder:text-[#645c58]/60 focus:border-(--accent)"
              placeholder="Contrôle, chapitre, brevet..."
            />
          </label>

          <label className="mt-4 block">
            <span className="mb-2 block text-sm font-semibold text-[#171313]">
              Notes utiles
            </span>
            <textarea
              maxLength={1000}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              rows={4}
              className="w-full resize-none rounded-xl border border-(--metal)/25 bg-(--paper) px-4 py-3 text-[#171313] outline-none transition placeholder:text-[#645c58]/60 focus:border-(--accent)"
              placeholder="Difficultés, disponibilités récurrentes, informations parents..."
            />
          </label>

          {message && (
            <p
              className={`mt-4 rounded-xl px-4 py-3 text-sm font-semibold ${
                status === "error"
                  ? "border border-[#d14f72]/25 bg-[#fff4f5] text-[#89132a]"
                  : "border border-(--metal)/25 bg-(--tint) text-(color:--accent)"
              }`}
            >
              {message}
            </p>
          )}

          <button
            type="button"
            disabled={reschedulingBooking ? !canReschedule : !canSubmit}
            onClick={reschedulingBooking ? submitReschedule : submitBooking}
            className={`mt-5 ${styles.action}`}
          >
            <Check size={18} />
            {status === "loading"
              ? reschedulingBooking
                ? "Déplacement..."
                : "Réservation..."
              : reschedulingBooking
                ? "Confirmer le déplacement"
                : !account
                  ? "Compte requis"
                  : !hasEnoughTokens
                    ? "Crédit d'heures insuffisant"
                    : "Confirmer le créneau"}
          </button>
        </section>
        <section className={styles.card}>
          <div className="mb-5 flex items-center gap-3">
            <div className={styles.icon}>
              <Video size={22} />
            </div>
            <div>
              <h2 className={styles.title}>
                Mes réservations
              </h2>
              <p className="mt-1 text-sm text-[#645c58]">
                {account ? "Retrouvez vos cours et vos liens de connexion." : "Connectez-vous pour retrouver vos cours et vos liens de visio."}
              </p>
            </div>
          </div>

          {bookings.length > 0 ? (
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {bookings.slice(0, 6).map((booking) => (
                <article
                  key={booking.id}
                  className="rounded-[1.15rem] border border-(--metal)/25 bg-(--paper) p-4"
                >
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <p className="font-semibold text-[#171313]">{booking.planTitle}</p>
                    <span className="rounded-full bg-(--accent) px-3 py-1 text-xs font-semibold text-white">
                      {getBookingStatusLabel(booking.status)}
                    </span>
                  </div>
                  <p className="flex items-center gap-2 text-sm text-[#645c58]">
                    <CalendarDays size={16} />
                    {formatDateLabel(booking.date, "long")} · {booking.time}
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-sm text-[#645c58]">
                    <Video size={16} />
                    {booking.studentName} · {booking.level}
                  </p>
                  <p className="mt-3 text-sm font-medium text-[#171313]">
                    {booking.topic}
                  </p>
                  {cancellingBookingId === booking.id && (
                    <div className="mt-4 rounded-xl border border-(--metal)/30 bg-white p-3">
                      <label className="block">
                        <span className="mb-2 block text-xs font-semibold text-[#171313]">
                          Motif de l’annulation
                        </span>
                        <textarea
                          value={cancellationReason}
                          onChange={(event) =>
                            setCancellationReason(event.target.value)
                          }
                          rows={3}
                          maxLength={800}
                          className="w-full resize-none rounded-lg border border-(--metal)/30 bg-(--paper) px-3 py-2 text-sm text-[#171313] outline-none transition focus:border-(--accent)"
                          placeholder="Expliquez brièvement votre demande..."
                        />
                      </label>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setCancellingBookingId(null);
                            setCancellationReason("");
                            setChangeStatus(null);
                          }}
                          className="min-h-10 rounded-full border border-(--metal)/35 px-3 text-xs font-semibold text-[#645c58] transition hover:border-(--accent)"
                        >
                          Retour
                        </button>
                        <button
                          type="button"
                          disabled={
                            cancellationReason.trim().length < 3 ||
                            status === "loading"
                          }
                          onClick={() => requestBookingCancellation(booking.id)}
                          className="min-h-10 rounded-full bg-(--accent) px-3 text-xs font-semibold text-white transition hover:bg-(--accent-hover) disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          Confirmer
                        </button>
                      </div>
                    </div>
                  )}
                  {changeStatus?.bookingId === booking.id && (
                    <p
                      className={`mt-3 rounded-xl border px-3 py-2 text-xs font-semibold ${
                        changeStatus.type === "error"
                          ? "border-[#d14f72]/25 bg-white text-[#89132a]"
                          : "border-(--accent)/20 bg-(--tint) text-(color:--accent)"
                      }`}
                    >
                      {changeStatus.message}
                    </p>
                  )}
                  {!["cancel_requested", "reschedule_requested", "cancelled"].includes(
                    booking.status,
                  ) && (
                    <div className="mt-4 grid gap-2 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => startReschedule(booking)}
                        className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-(--metal)/35 bg-white px-3 text-xs font-semibold text-(color:--accent) transition hover:border-(--accent)"
                      >
                        <RefreshCw size={14} />
                        Déplacer
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCancellingBookingId(booking.id);
                          setCancellationReason("");
                          setChangeStatus(null);
                        }}
                        className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-(--metal)/35 bg-white px-3 text-xs font-semibold text-(color:--accent) transition hover:border-(--accent)"
                      >
                        <XCircle size={14} />
                        Annuler
                      </button>
                    </div>
                  )}
                  {booking.videoUrl && (
                    <a
                      href={booking.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-(--accent) px-4 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-(--accent-hover)"
                    >
                      <Video size={16} />
                      Rejoindre la visio
                    </a>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-(--metal)/25 bg-(--paper) px-4 py-3 text-sm text-[#645c58]">
              {account ? "Aucune réservation pour ce compte." : "Après confirmation, votre cours apparaîtra ici."}
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
