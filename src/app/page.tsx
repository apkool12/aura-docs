import Hero from "@/components/home/Hero";
import StatsGrid from "@/components/home/StatsGrid";
import CategoryChart from "@/components/home/CategoryChart";
import JourneySection from "@/components/home/JourneySection";
import { getHubMeta, getTroubleshootingData } from "@/lib/data";

export default function HomePage() {
  const meta = getHubMeta();
  const { entries } = getTroubleshootingData();

  return (
    <>
      <Hero entryCount={meta.entry_count} />
      <StatsGrid meta={meta} />
      <CategoryChart meta={meta} />
      <JourneySection entries={entries} totalCount={meta.entry_count} />
    </>
  );
}
