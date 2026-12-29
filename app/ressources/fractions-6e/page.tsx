import RevisionGuide, { guideMetadata } from "@/components/RevisionGuide";
import { guides } from "@/lib/revisions";

const guide = guides.find(item => item.slug === "fractions-6e")!;
export const metadata = guideMetadata(guide);

export default function GuidePage() {
  return <RevisionGuide guide={guide} />;
}
