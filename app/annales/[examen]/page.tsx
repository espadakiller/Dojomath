import { notFound } from "next/navigation";
import UpcomingLevel, { upcomingMetadata } from "@/components/UpcomingLevel";
import { examSections } from "@/lib/learning";

type Props = { params: Promise<{ examen: string }> };

export function generateStaticParams() {
  return examSections.map(({ slug }) => ({ examen: slug }));
}

async function getExam({ params }: Props) {
  const { examen } = await params;
  return examSections.find(item => item.slug === examen) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const exam = await getExam(props);
  return upcomingMetadata(exam.title, `/annales/${exam.slug}`);
}

export default async function ExamPage(props: Props) {
  const exam = await getExam(props);
  return <UpcomingLevel group="Annales" label={exam.label} href={`/annales/${exam.slug}`} />;
}
