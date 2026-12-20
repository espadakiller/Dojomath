import Image from "next/image";
import styles from "./ClassGallery.module.css";

const photos = Array.from({ length: 10 }, (_, i) =>
  `/hero-rail/rail-${String(i + 1).padStart(2, "0")}.png`,
);

function PhotoStrip({ reverse = false }: { reverse?: boolean }) {
  const sequence = reverse ? [...photos].reverse() : photos;
  return (
    <div className={styles.strip} aria-hidden="true">
      <div className={styles.track}>
        {[...sequence, ...sequence].map((src, index) => (
          <Image key={index} src={src} alt="" width={180} height={128} quality={65} sizes="135px" />
        ))}
      </div>
    </div>
  );
}

export default function ClassGallery() {
  return (
    <div className={styles.gallery}>
      <PhotoStrip />
      <div className={styles.photo}>
        <Image
          src="/hero.jpg"
          alt="Élève travaillant les mathématiques dans un espace calme"
          width={900}
          height={720}
          quality={72}
          sizes="(max-width: 760px) 88vw, (max-width: 1320px) 41vw, 560px"
        />
      </div>
      <PhotoStrip reverse />
    </div>
  );
}
