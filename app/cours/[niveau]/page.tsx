import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { courses } from "@/lib/learning";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ niveau: string }> };

export function generateStaticParams() {
  return courses.map(({ slug }) => ({ niveau: slug }));
}

async function getCourse({ params }: Props) {
  const { niveau } = await params;
  const course = courses.find(item => item.slug === niveau);
  if (!course) notFound();
  const title = course.group === "Supérieur"
    ? `${course.label} dans le supérieur`
    : `Cours de maths en ${course.label.toLowerCase()}`;
  return { ...course, title };
}

export async function generateMetadata(props: Props) {
  const course = await getCourse(props);
  return pageMetadata(course.title, course.intro, `/cours/${course.slug}`);
}

export default async function LevelPage(props: Props) {
  const course = await getCourse(props);
  const higher = course.group === "Supérieur";
  return (
    <main className="mx-auto max-w-6xl px-6 pt-28 pb-24 md:pt-36">
      <Breadcrumbs items={[{ label: "Cours", href: "/cours" }, { label: course.label, href: `/cours/${course.slug}` }]} />
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <header>
          <p className="text-sm font-bold tracking-widest text-[#6f1022] uppercase">{course.group} · Cours individuel en visio</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">{course.title}</h1>
          <p className="mt-6 text-lg leading-8 text-[#55453f]">{course.intro}</p>
          {higher && <p className="mt-4 leading-7">Avant de réserver, <Link className="font-semibold underline" href="/contact">transmettez votre programme</Link> pour vérifier que je peux vous accompagner sur ce chapitre.</p>}
          <Link className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#6f1022] px-6 py-4 font-semibold text-white" href={`/reservation?niveau=${course.slug}`}>
            Voir les créneaux <ArrowRight size={18} />
          </Link>
          <p className="mt-3 text-sm">30 € pour 1 h · Sans engagement</p>
        </header>
        <section className="rounded-3xl border border-[#b88a3b]/35 bg-[#fffaf3] p-6 shadow-xl shadow-[#6f1022]/5 sm:p-9">
          <h2 className="text-2xl font-semibold tracking-tight">À vous de jouer</h2>
          <p className="my-5 text-lg leading-8">{course.question}</p>
          <details className="border-t border-[#b88a3b]/30 pt-4">
            <summary className="cursor-pointer font-semibold text-[#6f1022]">Voir la correction</summary>
            <p className="mt-4 leading-7 text-[#55453f]">{course.answer}</p>
          </details>
        </section>
      </div>
      <nav className="mt-14 flex flex-wrap gap-x-6 gap-y-4 border-t border-[#6f1022]/20 pt-6 font-semibold text-[#6f1022]" aria-label="Autres cours">
        {courses.filter(item => item.group === course.group && item.slug !== course.slug).map(item =>
          <Link key={item.slug} className="hover:underline" href={`/cours/${item.slug}`}>{item.label}</Link>
        )}
        {!higher && <Link className="hover:underline" href={course.group === "Collège" ? "/annales/brevet" : "/annales/bac"}>Annales du {course.group === "Collège" ? "brevet" : "bac"}</Link>}
        <Link className="hover:underline" href="/remise-a-niveau-maths">Remise à niveau</Link>
      </nav>
    </main>
  );
}
