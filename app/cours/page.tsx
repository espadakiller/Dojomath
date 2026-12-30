import { pageMetadata } from "@/lib/metadata";
import LessonHeader from "@/components/LessonHeader";

export const metadata = pageMetadata("Cours de maths par niveau et annales", "Explore les parcours du collège, du lycée et du supérieur. Les cours et exercices de 6e et de 4e sont déjà accessibles gratuitement en PDF.", "/cours");

export default function CoursPage() {
  return (
    <main className="px-4 pb-24 pt-24 sm:px-6 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <LessonHeader />
      </div>
    </main>
  );
}
