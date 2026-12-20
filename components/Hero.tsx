import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, CalendarDays, NotebookPen, Video } from "lucide-react";

export default function Hero() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pt-28 pb-14 sm:px-8 md:pt-36 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pt-40 lg:pb-20">
        <div>
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[#76152b] uppercase sm:text-sm">
            <Video size={19} /> Cours particuliers en visio
          </p>
          <h1 className="mt-5 text-[clamp(2.6rem,6vw,5.25rem)] leading-[1.04] font-semibold tracking-[-0.065em] text-[#271d1a]">
            Les maths,<br /> enfin <em className="relative font-serif font-normal tracking-[-0.055em] text-[#79152b]">claires.
              <svg aria-hidden="true" viewBox="0 0 220 16" className="absolute -bottom-1 left-0 w-full fill-[#dfa441]"><path d="M1 13 Q85 -8 216 9 Q221 13 211 12 Q115 5 5 16Z"/></svg>
            </em>
          </h1>
          <p className="mt-7 max-w-[31rem] text-lg leading-relaxed text-[#574d48] sm:text-xl">
            Du collège au supérieur, je reprends avec votre enfant ce qui bloque, puis il refait un exercice seul pour vérifier qu’il a compris.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href="/reservation?plan=liberte" className="inline-flex items-center gap-3 rounded-full bg-[#76152b] px-6 py-4 font-semibold text-white transition hover:bg-[#521020]">Voir les créneaux <ArrowRight size={19} /></Link>
            <Link href="/contact" className="py-2 font-semibold text-[#76152b] underline underline-offset-5">Poser une question</Link>
          </div>
          <p className="mt-4 text-sm text-[#594e49]"><strong>30 € pour 1 h</strong> · En individuel, sans engagement</p>
        </div>
        <div className="relative mx-2 lg:mx-0">
          <div className="absolute inset-0 translate-x-2 translate-y-2 rotate-3 rounded-[2rem] border-2 border-[#dba44d]" />
          <Image src="/hero-rail/rail-02.png" width={960} height={820} preload sizes="(min-width:1024px) 46vw, 95vw" alt="Élève travaillant sur son cahier devant un cours en visio" className="relative aspect-[1.45] w-full rounded-[2rem] object-cover lg:aspect-[1.16]" />
          <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-xl shadow-black/10 lg:-left-8">
            <BadgeCheck className="text-[#76152b]" size={32} />
            <p className="text-sm leading-6 text-[#574d48]"><strong className="block text-base text-[#291e1a]">Professeur certifié</strong>Plus de 5 ans de cours particuliers</p>
          </div>
        </div>
      </section>
      <div className="bg-[#641327] text-[#fffaf3]">
        <div className="mx-auto grid max-w-6xl gap-5 px-7 py-7 sm:grid-cols-3">
          {([[CalendarDays, "Revoir les bases", "/remise-a-niveau-maths"], [NotebookPen, "Réviser le brevet", "/preparation-brevet-maths"], [BadgeCheck, "Préparer le bac", "/preparation-bac-maths"]] as const).map(([Icon, title, href]) => (
            <Link key={href} href={href} className="group flex items-center gap-3 font-semibold sm:justify-center"><Icon className="shrink-0 text-[#ffd893]" />{title}<ArrowRight size={17} className="transition group-hover:translate-x-1" /></Link>
          ))}
        </div>
      </div>
    </>
  );
}
