import { EntropyBrain } from "@/components/easteregg/EntropyBrain";
import { AlbumGrid } from "@/components/music/AlbumGrid";
import { FeaturedTrackList } from "@/components/music/FeaturedTrackList";
import { LatestRelease } from "@/components/music/LatestRelease";
import { SpotifyArtistEmbed } from "@/components/music/SpotifyArtistEmbed";
import { NotifyButton } from "@/components/notify/NotifyButton";
import { PlatformLinks } from "@/components/platforms/PlatformLinks";
import { siteConfig } from "@/data/site";
import { trackPageHrefs } from "@/lib/release/track-links";
import type { MusicCatalog } from "@/lib/spotify/types";
import styles from "./MusicSection.module.css";

type Props = {
  catalog: MusicCatalog;
};

export function MusicSection({ catalog }: Props) {
  const latest =
    catalog.latestRelease?.verified === true ? catalog.latestRelease : null;

  return (
    <section id="muzik" className={`section-shell ${styles.section}`} aria-label="Müzik">

      <div className={`section-content ${styles.content}`}>
        <h1 className="sr-only">{siteConfig.music.title}</h1>

        <div className={styles.lead}>
          <LatestRelease release={latest} all={catalog.releases}>
            <PlatformLinks variant="listen" placement="music" />
            <NotifyButton className="editorial-link" label="YENİ PARÇA OLUNCA HABER VER" />
          </LatestRelease>
          <EntropyBrain id="music-heading-edge" />
        </div>

        <div className={styles.player}>
          <SpotifyArtistEmbed tracks={catalog.verifiedSingleTracks || []} pageHrefs={trackPageHrefs(catalog)} />
        </div>

        <div className={styles.featured}>
          <FeaturedTrackList catalog={catalog} />
        </div>

        <div className={styles.disco}>
          <h2 className="sr-only">{siteConfig.music.discographyTitle}</h2>
          <EntropyBrain id="discography-divider" />
          <AlbumGrid catalog={catalog} />
        </div>
      </div>
    </section>
  );
}
