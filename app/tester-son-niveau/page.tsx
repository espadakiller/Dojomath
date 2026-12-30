import { Hourglass } from "lucide-react";
import { upcomingMetadata } from "@/components/UpcomingLevel";
import styles from "@/components/Lessons.module.css";

export const metadata = upcomingMetadata("Tester son niveau", "/tester-son-niveau");

export default function TestLevelPage() {
  return (
    <main className="mx-auto grid min-h-[72svh] max-w-5xl content-center px-4 pb-14 pt-32">
      <header className={`${styles.cover} ${styles.upcoming}`}>
        <p className={styles.kicker}>Tester son niveau</p>
        <h1>Bientôt <em>disponible</em></h1>
        <span className={styles.seal} aria-hidden="true"><Hourglass /></span>
      </header>
    </main>
  );
}
