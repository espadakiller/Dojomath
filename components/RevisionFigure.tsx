import type { Guide } from "@/lib/revisions";
import styles from "./Revisions.module.css";

export default function RevisionFigure({ slug }: { slug: Guide["slug"] }) {
  // The text of the lesson also describes each diagram.
  return (
    <svg className={styles.diagram} viewBox="0 0 320 144" aria-hidden="true" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" textAnchor="middle">
      {slug === "fractions-6e" && (
        <>
          <path d="M25 78H298l-7-5m7 5-7 5" />
          {Array.from({ length: 9 }, (_, i) =>
            <path key={i} d={`M${32 + i * 32} ${i % 4 === 0 ? 66 : 72}V${i % 4 === 0 ? 90 : 84}`} />)}
          <path d="M32 65q16-24 32 0q16-24 32 0q16-24 32 0q16-24 32 0q16-24 32 0" stroke="#ad7128" strokeWidth="1.6" />
          <circle cx="192" cy="78" r="5" fill="#6f1022" />
          <path d="M192 60V40" strokeDasharray="2 4" />
          <text x="32" y="111">0</text><text x="64" y="111">¼</text><text x="160" y="111">1</text>
          <text x="192" y="30" className={styles.result}>5/4</text><text x="288" y="111">2</text>
        </>
      )}
      {slug === "calcul-fractions" && (
        <>
          {Array.from({ length: 12 }, (_, i) => <rect key={i} x={34 + i * 21} y="50" width="21" height="42" strokeWidth="1.5" stroke="#fff9ee" fill={i < 4 ? "#72132a" : i < 7 ? "#bb8439" : "#e4d1b3"} />)}
          <path d="M35 41v-5h82v5 M119 41v-5h61v5" strokeWidth="1.4" />
          <text x="76" y="26">⅓</text><text x="150" y="26">¼</text>
          <text x="160" y="124" className={styles.result}>4/12 + 3/12 = 7/12</text>
        </>
      )}
      {slug === "theoreme-pythagore-4e" && (
        <>
          <path d="M94 21V117H222Z" fill="#b88a3b18" />
          <path d="M94 21L222 117" stroke="#ab6e1d" strokeWidth="3.5" />
          <path d="M94 104h13v13" strokeWidth="1.6" />
          <path d="M96 18l9-12 128 96-9 12" stroke="#ad7128" strokeWidth="1" strokeDasharray="3 4" />
          <text x="80" y="25">B</text><text x="80" y="123">A</text><text x="236" y="123">C</text>
          <text x="59" y="75">6 cm</text><text x="158" y="137">8 cm</text>
          <text x="190" y="49" className={styles.result}>?</text>
        </>
      )}
    </svg>
  );
}
