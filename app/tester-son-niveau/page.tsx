import RaceGame from "@/components/race/RaceGame";

export const metadata = {
  title: "La course du dojo · Tester son niveau",
  robots: { index: false, follow: false },
};

export default function TestLevelPage() {
  return <RaceGame />;
}
