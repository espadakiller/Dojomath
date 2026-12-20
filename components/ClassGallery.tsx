import Image from "next/image";
import styles from "./ClassGallery.module.css";

const photos = Array.from({ length: 10 }, (_, i) =>
  `/hero-rail/rail-${String(i + 1).padStart(2, "0")}.png`,
);

export default function ClassGallery() {
  return (
    <div className={styles.gallery}>
      <div className={styles.arch} aria-hidden="true">
        {photos.map((src, index) => (
          <Image
            key={src}
            src={src}
            alt=""
            width={180}
            height={128}
            quality={65}
            sizes="120px"
            style={{ rotate: `${index * 360 / photos.length}deg` }}
          />
        ))}
      </div>
      <div className={styles.photo}>
        <Image
          src="/hero.jpg"
          alt="Élève travaillant les mathématiques dans un espace calme"
          width={900}
          height={720}
          quality={72}
          sizes="(max-width: 760px) 60vw, (max-width: 1320px) 29vw, 380px"
        />
      </div>
      <div className={styles.strip} aria-hidden="true">
        <div className={styles.track}>
          {[...photos, ...photos].map((src, index) => (
            <Image key={index} src={src} alt="" width={180} height={128} quality={65} sizes="120px" />
          ))}
        </div>
      </div>
    </div>
  );
}
