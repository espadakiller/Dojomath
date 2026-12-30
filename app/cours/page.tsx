import { pageMetadata } from "@/lib/metadata";
import LessonHeader from "@/components/LessonHeader";
import Link from "next/link";

export const metadata = pageMetadata("Cours de maths par niveau et annales", "Explore les parcours du collège, du lycée et du supérieur. Les cours et exercices de 6e et de 4e sont déjà accessibles gratuitement en PDF.", "/cours");

export default function CoursPage() {
  return (
    <main className="px-4 pb-24 pt-24 sm:px-6 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <LessonHeader />
        <nav aria-label="Accompagnement" className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-3 border-t border-[#6f1022]/20 pt-6 font-semibold text-[#6f1022] [&_a:hover]:underline">
          <Link href="/cours-maths-college-en-ligne">Soutien au collège</Link>
          <Link href="/preparation-brevet-maths">Préparation brevet</Link>
          <Link href="/remise-a-niveau-maths">Remise à niveau</Link>
          <Link href="/reservation">Voir les créneaux</Link>
        </nav>
      </div>
    </main>
  );
}
