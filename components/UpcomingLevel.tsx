import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Hourglass } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { chapters } from "@/lib/chapters";
import { courses } from "@/lib/learning";
import { pageMetadata } from "@/lib/metadata";
import styles from "./Lessons.module.css";

export function upcomingMetadata(title: string, href: string) {
  return {
    ...pageMetadata(`${title} · Bientôt disponible`, "Les ressources de ce parcours sont en préparation.", href),
    robots: { index: false, follow: true },
  };
}

type Props = { group: string; label: string; href: string };

export default function UpcomingLevel({ group, label, href }: Props) {
  return (
    <main className="mx-auto max-w-6xl px-4 pb-24 pt-24 sm:px-6 md:pt-32">
      <Breadcrumbs items={[{ label: "Cours", href: "/cours" }, { label, href }]} />
      <header className={`${styles.cover} ${styles.upcoming}`}>
        <p className={styles.kicker}>{group} · {label}</p>
        <h1>Bientôt <em>disponible</em></h1>
        <Link className={styles.back} href="/cours"><ArrowLeft size={18} /> Tous les niveaux</Link>
        <span className={styles.seal} aria-hidden="true"><Hourglass strokeWidth={1.2} /></span>
      </header>
      <nav className={styles.ready} aria-label="Déjà en ligne">
        <h2>Déjà en ligne</h2>
        {courses.filter(({ slug }) => chapters[slug]?.length).map(({ label, slug }) => (
          <Link href={`/cours/${slug}`} key={slug}>Maths en {label} <ArrowUpRight size={17} /></Link>
        ))}
      </nav>
    </main>
  );
}
