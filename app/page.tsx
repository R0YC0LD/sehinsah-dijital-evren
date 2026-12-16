import { SiteShell } from "@/components/SiteShell";
import { BioTeaser } from "@/components/home/BioTeaser";
import { HeroSection } from "@/components/hero/HeroSection";
import { LatestStrip } from "@/components/home/LatestStrip";
import { ConcertSection } from "@/components/concerts/ConcertSection";
import { InstagramSection } from "@/components/sections/InstagramSection";
import { getMusicCatalog } from "@/lib/spotify/catalog-service";

export default async function HomePage() {
  const catalog = await getMusicCatalog();

  return (
    <SiteShell catalog={catalog}>
      <main id="main" className="main">
        <HeroSection />
        <LatestStrip catalog={catalog}>
          <ConcertSection variant="next" />
        </LatestStrip>
        <InstagramSection />
      </main>
      <BioTeaser />
    </SiteShell>
  );
}
