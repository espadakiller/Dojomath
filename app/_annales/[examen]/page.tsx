import { ArrowUpRight, FileText } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { exams } from "@/lib/learning";
import { pageMetadata } from "@/lib/metadata";

// Page conservée hors des routes publiques pendant la pause des annales.
type Props = { params: Promise<{ examen: string }> };

export function generateStaticParams() {
  return exams.map(({ slug }) => ({ examen: slug }));
}

async function getExam({ params }: Props) {
  const { examen } = await params;
  return exams.find(item => item.slug === examen) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const exam = await getExam(props);
  return pageMetadata(exam.title, exam.description, `/annales/${exam.slug}`);
}

export default async function ExamPage(props: Props) {
  const exam = await getExam(props);
  return (
    <main className="mx-auto max-w-5xl px-6 pt-28 pb-24 md:pt-36">
      <Breadcrumbs items={[{ label: "Ressources", href: "/ressources" }, { label: exam.title, href: `/annales/${exam.slug}` }]} />
      <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">{exam.title}</h1>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-[#55453f]">{exam.description}</p>
      <section className="mt-10 rounded-3xl border border-[#b88a3b]/35 bg-[#fffaf3] p-6 sm:p-10">
        <h2 className="mb-5 text-2xl font-semibold tracking-tight">Sujets officiels de 2026</h2>
        {exam.papers.map(paper => (
          <a key={paper.file} className="flex items-center gap-3 border-t border-[#b88a3b]/35 py-5 font-semibold text-[#6f1022] hover:underline"
            href={`https://www.education.gouv.fr/sites/default/files/document/${paper.file}`}>
            <FileText className="shrink-0" size={20} /> {paper.name}
            <span className="ml-auto flex items-center gap-1 text-sm">PDF <ArrowUpRight size={17} /></span>
          </a>
        ))}
        <a className="text-sm text-[#55453f] underline" href="https://www.education.gouv.fr/brevet-bac-et-cap-les-sujets-des-examens-2026-504911">
          Tous les sujets sur le site du ministère de l’Éducation nationale
        </a>
      </section>
      <div className="mt-8 flex flex-wrap items-center gap-6 font-semibold text-[#6f1022]">
        <Link href={`/preparation-${exam.slug}-maths`} className="rounded-full bg-[#6f1022] px-5 py-3 text-white">Préparer le {exam.slug} en cours individuel</Link>
        {exams.filter(other => other !== exam).map(other =>
          <Link key={other.slug} className="underline" href={`/annales/${other.slug}`}>Annales du {other.slug}</Link>
        )}
      </div>
    </main>
  );
}
