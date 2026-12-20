import { pageMetadata } from "@/lib/metadata";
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
        <h1 className="px-2 text-3xl font-semibold tracking-tight sm:text-5xl">Choisissez votre cours de maths</h1>
        <p className="my-4 px-2 leading-7 text-[#574d48]">Horaires de Paris · Cours individuel en visio. Le créneau reste libre jusqu’à votre confirmation après paiement. <Link className="font-semibold underline" href="/conditions-generales-de-vente">Conditions de vente</Link></p>
        <BookingEmbed key={`${initialPlan}-${course?.slug ?? ""}`} initialPlan={initialPlan} initialLevel={initialLevel} initialTopic={course?.group === "Supérieur" ? course.label : ""} days={days} availability={availability} />

        <section className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="glass rounded-[2rem] p-6 md:p-8">
            <p className="eyebrow text-[#6f1022]">Pourquoi un compte ?</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em]">Un historique clair</h2>
            <p className="mt-5 leading-7 text-[#645c58]">Le compte relie les paiements aux réservations, conserve le solde d’heures et permet de retrouver le lien Google Meet. Il évite également qu’un créneau soit attribué deux fois.</p>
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
