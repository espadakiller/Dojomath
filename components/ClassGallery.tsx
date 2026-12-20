"use client";

import Image from "next/image";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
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
          <Image
            key={index}
            src={src}
            alt=""
            width={180}
            height={128}
            quality={65}
            sizes="156px"
          />
        ))}
      </div>
    </div>
  );
}

export default function ClassGallery() {
  const [paused, setPaused] = useState(false);

  return (
    <div className={styles.gallery} data-paused={paused}>
      <PhotoStrip />
      <div className={styles.photo}>
        <Image
          src="/hero.jpg"
          alt="Élève travaillant les mathématiques dans un espace calme"
          width={900}
          height={720}
          quality={72}
          sizes="(min-width: 1440px) 630px, (min-width: 900px) 45vw, 88vw"
        />
        <button
          type="button"
          aria-label={paused ? "Relancer le défilement des photos" : "Mettre en pause le défilement des photos"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>
      <PhotoStrip reverse />
    </div>
  );
}
