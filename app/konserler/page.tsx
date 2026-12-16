import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { ConcertSection } from "@/components/concerts/ConcertSection";
import { siteConfig } from "@/data/site";
import { getMusicCatalog } from "@/lib/spotify/catalog-service";

export const metadata: Metadata = {
  title: `Konserler — ${siteConfig.displayName}`,
  description: siteConfig.calendar.subtitle,
};

export const revalidate = 3600;

export default async function ConcertsPage() {
  const catalog = await getMusicCatalog();

  return (
    <SiteShell catalog={catalog}>
      <main id="main" className="main">
        <ConcertSection />
      </main>
    </SiteShell>
  );
}
