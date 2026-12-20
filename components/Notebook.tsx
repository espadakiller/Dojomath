import { memo } from "react";
import styles from "./Hero.module.css";

// Project the cross sections of a tube onto the cover. Each course has
// its own curve, drawn as vector lines even on high-density screens.
function sectionAt(t: number, volume: number) {
  switch (volume) {
    case 0:
      return [89 * Math.cos(t), 64 * Math.sin(t) + 32 * Math.sin(2 * t), 66 * Math.cos(2 * t)];
    case 1:
      return [34 * (Math.sin(t) + 2 * Math.sin(2 * t)), 34 * (Math.cos(t) - 2 * Math.cos(2 * t)), 42 * Math.sin(3 * t)];
    case 2:
      return [92 * Math.cos(t), 60 * Math.sin(2 * t), 75 * Math.sin(t)];
    default:
      return [83 * Math.cos(t), 83 * Math.sin(t), 57 * Math.sin(4 * t)];
  }
}

function Engraving({ volume }: { volume: number }) {
  const count = 84;
  const radius = [40, 27, 38, 42][volume];
  return (
    <svg viewBox="-145 -145 290 290" fill="none" stroke="currentColor" strokeWidth="1.25">
      <g transform="rotate(-25)">
        {Array.from({ length: count }, (_, i) => {
          const t = (i / count) * 2 * Math.PI;
          const [x, y, z] = sectionAt(t, volume);
          const [dx, dy, dz] = sectionAt(t + 0.001, volume);
          const angle = Math.atan2(dy - y, dx - x) * 180 / Math.PI;
          const ratio = Math.abs(dz - z) / Math.hypot(dx - x, dy - y, dz - z);
          return (
            <ellipse
              key={i}
              transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${angle.toFixed(2)})`}
              rx={(radius * ratio).toFixed(2)}
              ry={radius}
              opacity={(0.78 + z / 360).toFixed(2)}
            />
          );
        })}
      </g>
    </svg>
  );
}

export default memo(function Notebook({ title, level, volume }: {
  title: string;
  level: string;
  volume: number;
}) {
  return (
    <div className={styles.object} aria-hidden="true">
      <div className={styles.shadow} />
      <div className={styles.orbit}>
        <i /><i /><i />
      </div>
      <div className={styles.book}>
        <div className={styles.back} />
        <div className={styles.pages} />
        <div className={styles.bottom} />
        <div className={styles.spine}>
          <span>DojoMath</span>
          <span>0{volume + 1}</span>
        </div>
        <div className={styles.cover}>
          <div className={styles.frame}>
            <div className={styles.imprint}><span />DojoMath</div>
            <div className={styles.print} key={volume}>
              <Engraving volume={volume} />
              <span>{title}</span>
              <small>{level}</small>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.pencil}><i /></div>
    </div>
  );
});
