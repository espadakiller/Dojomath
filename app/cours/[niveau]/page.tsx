import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import ChapterList from "@/components/ChapterList";
import LessonHeader from "@/components/LessonHeader";
import styles from "@/components/Lessons.module.css";
import { chapters } from "@/lib/chapters";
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
  return course;
}

export async function generateMetadata(props: Props) {
  const { slug, label, intro } = await getCourse(props);
  const title = chapters[slug] ? `Cours de maths en ${label} et exercices PDF gratuits` : `Maths en ${label} au collège`;
  return pageMetadata(title, intro, `/cours/${slug}`);
}

export default async function LevelPage(props: Props) {
  const course = await getCourse(props);
  const units = chapters[course.slug];
  return (
    <main className="mx-auto max-w-6xl px-4 pb-24 pt-24 sm:px-6 md:pt-32">
      <Breadcrumbs items={[{ label: "Cours", href: "/cours" }, { label: course.label, href: `/cours/${course.slug}` }]} />
      <LessonHeader level={course.slug} />
      {units && <ChapterList key={course.slug} chapters={units} />}
      <section className={styles.exercise}>
        <h2>À toi de jouer</h2>
        <p>{course.question}</p>
        <details>
          <summary>Voir la correction</summary>
          <p>{course.answer}</p>
        </details>
      </section>
      <section className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-[#6f1022]/20 pt-9">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Cours particulier en visio</h2>
          <p className="mt-2 text-[#55453f]">30 € pour 1 h avec un enseignant · Sans engagement</p>
        </div>
        <Link className="inline-flex items-center gap-3 rounded-full bg-[#6f1022] px-6 py-4 font-semibold text-white" href={`/reservation?niveau=${course.slug}`}>
          Voir les créneaux <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}
