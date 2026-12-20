import { pageMetadata } from "@/lib/metadata";
import { Clock } from "lucide-react";
import Link from "next/link";

import { pricingPlans } from "@/lib/pricing";
import { courses } from "@/lib/learning";
import { readBookings } from "@/lib/booking-store";
import { bookingsOverlap, getBookingDays, getSlotsForPlan, bookingPlanRules } from "@/lib/booking";
import BookingEmbed from "@/components/BookingEmbed";

export const metadata = pageMetadata("Réserver un cours de maths en ligne", "Consultez les disponibilités, choisissez une formule et réservez votre cours individuel de mathématiques en visio.", "/reservation");

export default async function ReservationPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string; niveau?: string }>;
}) {
  const { plan, niveau } = await searchParams;
  const course = courses.find(item => item.slug === niveau);
  const initialLevel = course?.group === "Supérieur" ? "Supérieur" : course?.label;
  const initialPlan = pricingPlans.find(item => item.id === plan)?.id ?? "liberte";
  const days = getBookingDays();
  const records = await readBookings().catch(() => null);
  const busy = records?.filter(item => item.status !== "cancelled" && days.includes(item.date));
  // Send only open times to visitors. No booking or account identifiers.
  const availability = busy && Object.fromEntries(pricingPlans.map(({ id }) => [
    id, Object.fromEntries(days.map(date => [
      date, getSlotsForPlan(id, date).filter(time => !busy.some(item =>
        bookingsOverlap(item, { date, time, durationHours: bookingPlanRules[id].durationHours })
      )),
    ])),
  ]));
  return (
    <main className="px-3 pb-24 pt-24 sm:px-5 md:pt-32">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6 grid items-center gap-4 px-2 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.14em] text-[#245447]">Mathématiques · Cours individuel en visio</p>
            <h1 className="mt-3 text-4xl font-semibold leading-[1.06] tracking-[-0.055em] sm:text-5xl lg:text-[3.55rem]">
              Réserver <em className="whitespace-nowrap font-serif font-normal text-[#6f1022]">un cours</em>
            </h1>
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-[#245447]/20 bg-[#f4fbf7] p-4 text-sm leading-6 text-[#245447]">
            <Clock className="mt-0.5 shrink-0" size={20} />
            <p><strong>Horaires de Paris.</strong> Le créneau reste disponible pour les autres élèves jusqu’à votre confirmation. <Link className="font-semibold underline underline-offset-2" href="/conditions-generales-de-vente">Conditions de vente</Link></p>
          </div>
        </header>
        <BookingEmbed key={`${initialPlan}-${course?.slug ?? ""}`} initialPlan={initialPlan} initialLevel={initialLevel} initialTopic={course?.group === "Supérieur" ? course.label : ""} days={days} availability={availability} />

        <section className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="glass rounded-[2rem] p-6 md:p-8">
            <p className="eyebrow text-[#6f1022]">Pourquoi un compte ?</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em]">Un historique clair</h2>
            <p className="mt-5 leading-7 text-[#645c58]">Retrouvez dans votre compte le solde de vos heures, vos réservations et le lien Google Meet de chaque cours.</p>
          </div>
          <div className="glass rounded-[2rem] p-6 md:p-8">
            <p className="eyebrow text-[#6f1022]">Besoin d’aide ?</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em]">Posez la question avant de payer</h2>
            <p className="mt-5 leading-7 text-[#645c58]">Si le niveau, la formule ou le déroulement n’est pas clair, envoyez d’abord un message. Aucun achat n’est nécessaire pour demander un conseil.</p>
            <Link href="/contact" className="mt-5 inline-flex min-h-11 items-center rounded-full border border-[#6f1022]/30 bg-white px-5 font-semibold text-[#6f1022]">Contacter DojoMath</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
