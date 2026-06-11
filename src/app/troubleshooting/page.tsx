import TroubleshootingView from "@/components/troubleshooting/TroubleshootingView";
import { getTroubleshootingData } from "@/lib/data";

export default function TroubleshootingPage() {
  const { entries } = getTroubleshootingData();
  return <TroubleshootingView entries={entries} />;
}
