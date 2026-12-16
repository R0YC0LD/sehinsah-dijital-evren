import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { MusicSection } from "@/components/music/MusicSection";
import { siteConfig } from "@/data/site";
import { getMusicCatalog } from "@/lib/spotify/catalog-service";

export const metadata: Metadata = {
  title: `Müzik — ${siteConfig.displayName}`,
  description: siteConfig.music.subtitle,
};

export const revalidate = 21600;

export default async function MusicPage() {
  const catalog = await getMusicCatalog();

  return (
    <SiteShell catalog={catalog}>
      <main id="main" className="main">
        <MusicSection catalog={catalog} />
      </main>
    </SiteShell>
  );
}
