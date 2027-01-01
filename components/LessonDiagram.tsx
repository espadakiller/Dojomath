import type { LessonNote } from "@/lib/chapters";

type Diagram = NonNullable<LessonNote["diagram"]>;

// The worked example below each diagram also gives the values in plain text.
const figures = {
  segment: (
    <>
      <path d="M24 50H216 M24 43v14 M96 43v14 M216 43v14" />
      <path d="M24 50H96" stroke="#ae7626" strokeWidth="4" />
      <text x="24" y="77">A</text><text x="96" y="77">C</text><text x="216" y="77">B</text>
      <text x="60" y="35">3 cm</text><text x="156" y="35">5 cm</text>
    </>
  ),
  fractions: (
    <>
      <path d="M12 18h96v44H12z M132 18h24v44h-24z" fill="#822136" />
      <path d="M132 18h96v44h-96z M180 18v44 M204 18v44" />
      <path d="M36 19v42 M60 19v42 M84 19v42" stroke="#fffaf3" />
      <text x="60" y="85">4/4</text><text x="144" y="85">1/4</text>
    </>
  ),
  paralleles: (
    <>
      <path d="M30 22h180 M30 70h180 M103 4v86" />
      <path d="M103 32h10V22 M103 80h10V70" stroke="#ae7626" />
      <text x="224" y="27">(d)</text><text x="224" y="75">(f)</text>
      <text x="85" y="50">(g)</text>
    </>
  ),
  triangle: (
    <>
      <path d="M82 12V84h96z" fill="#b88a3b15" />
      <path d="M82 12l96 72" stroke="#ae7626" strokeWidth="3" />
      <path d="M82 74h10v10" />
      <text x="70" y="17">B</text><text x="70" y="90">A</text><text x="191" y="90">C</text>
      <text x="55" y="55">3 cm</text><text x="130" y="104">4 cm</text><text x="147" y="40">?</text>
    </>
  ),
  translation: (
    <>
      <path d="M16 20H224 M16 40H224 M16 60H224 M16 80H224 M20 6v88 M40 6v88 M60 6v88 M80 6v88 M100 6v88 M120 6v88 M140 6v88 M160 6v88 M180 6v88 M200 6v88 M220 6v88" stroke="#c7ab80" strokeWidth=".6" />
      <path d="M40 60l60-40m-10 1l10-1-5 9 M140 80l60-40m-10 1l10-1-5 9" />
      <path d="M40 60h60V20 M140 80h60V40" stroke="#ae7626" strokeDasharray="3 4" />
      <text x="30" y="73">A</text><text x="110" y="19">B</text>
      <text x="127" y="89">M</text><text x="212" y="36">M′</text>
    </>
  ),
};

export default function LessonDiagram({ diagram }: { diagram: Diagram }) {
  return (
    <svg viewBox="0 0 240 110" aria-hidden="true" stroke="currentColor" strokeWidth="2"
      strokeLinejoin="round" fill="none" textAnchor="middle">
      {figures[diagram]}
    </svg>
  );
}
