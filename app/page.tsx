import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { BookOpenCheck, Brain, CheckCircle2, GraduationCap, ShieldCheck, Target, Video } from "lucide-react";

import CourseCard from "@/components/CourseCard";
import FAQ from "@/components/FAQ";
import Hero from "@/components/Hero";
import PremiumButton from "@/components/PremiumButton";
import PricingCard from "@/components/PricingCard";
import SectionTitle from "@/components/SectionTitle";
import { pricingPlans } from "@/lib/pricing";

export const metadata = pageMetadata(
  "Cours particuliers de maths en ligne",
  "Cours individuels de mathématiques en visio, du collège au supérieur, avec un enseignant certifié. Une séance de 1 h à 30 € sans engagement.",
  "/",
);

export default function HomePage() {
  return (
    <main>
      <Hero />

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="text-sm font-bold tracking-widest text-[#76152b] uppercase">Extrait de cours · 4e</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Pourquoi le 5 change-t-il de signe ?</h2>
          <p className="mt-5 text-lg leading-8 text-[#574d48]">C’est souvent là que l’élève hésite. En cours, on écrit chaque opération des deux côtés de l’égalité. Puis on essaie avec d’autres nombres, sans aide.</p>
          <Link className="mt-5 inline-block font-semibold text-[#76152b] underline underline-offset-4" href="/ressources/equations-premier-degre">Continuer avec les exercices corrigés</Link>
        </div>
        <div className="rounded-3xl bg-[#193f37] p-7 text-white sm:p-10">
          <p className="font-serif text-4xl italic">3x + 5 = 20</p>
          <p className="mt-6 text-lg">Quelle opération permet d’isoler 3x ?</p>
          {[
            ["Soustraire 5 des deux côtés", "Exact ! On obtient 3x + 5 − 5 = 20 − 5, donc 3x = 15. On divise les deux côtés par 3 et on trouve x = 5."],
            ["Ajouter 5 des deux côtés", "L’égalité reste vraie, mais on obtient 3x + 10 = 25. Pour faire disparaître le + 5, essaie l’opération inverse."],
          ].map(([choice, explanation]) => (
            <details key={choice} name="equation" className="mt-3 rounded-xl border border-white/35 px-4 open:bg-white/10">
              <summary className="cursor-pointer py-4 font-medium">{choice}</summary>
              <p className="pb-4 leading-7 text-[#fff1ce]">{explanation}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="px-5 py-10">
        <div className="mx-auto max-w-7xl">
          <SectionTitle label="Accompagnements" title="Que souhaitez-vous travailler ?" description="Consultez le contenu, le déroulement et les réponses aux questions avant de réserver." />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <CourseCard href="/cours-maths-college-en-ligne" icon={Brain} title="Collège" description="6e à 3e, bases, méthode, contrôles et préparation au brevet." />
            <CourseCard href="/cours-maths-lycee-en-ligne" icon={GraduationCap} title="Lycée" description="Seconde, spécialité mathématiques, complémentaires et expertes." />
            <CourseCard href="/preparation-brevet-maths" icon={Target} title="Préparation brevet" description="Révisions ciblées, annales, gestion du temps et rédaction." />
            <CourseCard href="/preparation-bac-maths" icon={BookOpenCheck} title="Préparation bac" description="Automatismes, méthodes et entraînement sur des sujets types." />
            <CourseCard href="/remise-a-niveau-maths" icon={CheckCircle2} title="Remise à niveau" description="Un parcours progressif pour reconstruire les prérequis utiles." />
            <CourseCard href="/ressources" icon={Video} title="Exercices corrigés gratuits" description="Équations, fractions : fiches méthode, exemples guidés et exercices corrigés." />
          </div>
        </div>
      </section>

      <section className="px-5 py-10">
        <div className="mx-auto max-w-7xl">
          <SectionTitle label="Tarifs" title="Une heure ou un suivi régulier ?" description="Pour un premier cours, choisissez Liberté. Si vous prévoyez quatre heures dans le mois, la formule Progression vous fait économiser 10 €." />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.id} title={plan.title} price={plan.price} description={plan.description} features={[...plan.features]} ctaLabel="Voir les créneaux" link={`/reservation?plan=${plan.id}`} badge={plan.badge} highlighted={"highlighted" in plan ? plan.highlighted : false} />
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-[#645c58]">Avant tout paiement, consultez les <Link className="font-semibold text-[#6f1022] underline" href="/conditions-generales-de-vente">conditions générales de vente</Link>.</p>
        </div>
      </section>

      <section className="px-5 py-10">
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-[#b88a3b]/25 bg-[#fffaf3] p-7 shadow-xl shadow-[#6f1022]/8 md:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
            <div>
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#6f1022] text-white"><ShieldCheck size={30} /></span>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#6f1022]">Qui assure les cours ?</p>
              <h2 className="mt-3 text-4xl font-semibold tracking-[-0.05em]">Un enseignant certifié, actuellement en poste</h2>
            </div>
            <div className="space-y-5 text-lg leading-8 text-[#645c58]">
              <p>DojoMath est porté par un enseignant certifié qui accompagne des élèves en cours particuliers depuis plus de cinq ans. Son parcours comprend une licence de mathématiques à Strasbourg, un master enseignement à Dijon et un DUT en génie civil.</p>
              <p>Cette double culture, théorique et appliquée, permet d’accompagner les élèves qui reprennent les bases comme ceux qui s’orientent vers des études scientifiques.</p>
              <p className="rounded-2xl border border-[#b88a3b]/25 bg-[#fffaf6] p-5 text-base"><strong className="text-[#171313]">Transparence :</strong> aucune progression chiffrée ni réussite à un examen n’est garantie. Les résultats dépendent notamment du travail personnel, de l’assiduité et du point de départ de l’élève.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-10">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-[#b88a3b]/25 bg-[#fffaf3] p-5 shadow-xl shadow-[#6f1022]/8 md:p-10">
          <SectionTitle label="FAQ" title="Les réponses avant de réserver" />
          <FAQ />
        </div>
      </section>

      <section className="px-5 py-24">

          <div className="glass mx-auto max-w-4xl rounded-[2rem] p-10 text-center shadow-xl shadow-[#6f1022]/8">
            <h2 className="text-4xl font-semibold tracking-[-0.05em] text-[#171313] md:text-5xl">Quel chapitre vous pose problème ?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-[#645c58]">Choisissez un créneau et décrivez le chapitre ou le contrôle. Si vous hésitez sur la formule, posez d’abord votre question.</p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <PremiumButton href="/reservation">Voir les créneaux</PremiumButton>
              <PremiumButton href="/contact" variant="secondary">Poser une question</PremiumButton>
            </div>
          </div>

      </section>
    </main>
  );
}
