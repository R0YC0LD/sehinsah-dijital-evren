import Link from "next/link";
import { CoverImage } from "@/components/ui/CoverImage";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { siteConfig } from "@/data/site";
import { releaseSlug } from "@/lib/release/slug";
import type { SpotifyRelease } from "@/lib/spotify/types";
import { isDirectSpotifyAlbumUrl } from "@/lib/spotify/validate-links";
import styles from "./LatestRelease.module.css";

type Props = {
  release: SpotifyRelease | null;
  /** Slug çakışmalarını çözmek için tüm sürümler. */
  all?: SpotifyRelease[];
  children?: React.ReactNode;
};

export function LatestRelease({ release, all = [], children }: Props) {
  if (!release || !release.verified) {
    return (
      <div className={`panel ${styles.box}`}>
        <p className="meta-label">{siteConfig.music.latestTitle}</p>
        <p className={styles.empty}>{siteConfig.music.fallbackMessage}</p>
        <ExternalLink href={siteConfig.links.spotifyArtist} className={styles.cta}>
          {siteConfig.music.fallbackCta}
        </ExternalLink>
      </div>
    );
  }

  const safe = isDirectSpotifyAlbumUrl(
    release.spotifyUrl,
    release.spotifyId || release.id,
  );

  const typeLabel =
    release.albumType === "album"
      ? "Albüm"
      : release.albumType === "compilation"
        ? "Derleme"
        : release.albumType === "ep"
          ? "EP"
          : "Tekli";

  const cover = (
    <>
      {release.imageUrl ? (
        <CoverImage
          src={release.imageUrl}
          alt={`${release.name} albüm kapağı`}
          size="lg"
          priority
          fit="contain"
          className={styles.cover}
        />
      ) : (
        <div className={`display ${styles.fallback}`}>{release.name}</div>
      )}
    </>
  );

  return (
    <article className={styles.card}>
      {safe ? (
        <a
          href={release.spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.coverLink}
          aria-label={`${release.name} albümünü Spotify’da aç`}
        >
          {cover}
        </a>
      ) : (
        <div className={styles.coverLink}>{cover}</div>
      )}

      <div className={styles.info}>
        <h2 className={`display ${styles.name}`} data-split>{release.name}</h2>
        <p className={styles.meta}>
          {release.releaseYear} · {typeLabel}
          {release.totalTracks ? ` · ${release.totalTracks} parça` : ""}
        </p>
        {safe ? (
          <div className={styles.links}>
            <Link href={`/muzik/${releaseSlug(release, all)}`} className={styles.page}>
              DİNLE VE İZLE
            </Link>
            <ExternalLink href={release.spotifyUrl} className={styles.cta}>
              SPOTIFY’DA AÇ
            </ExternalLink>
          </div>
        ) : (
          <p className={styles.empty}>BAĞLANTI DOĞRULANAMADI</p>
        )}
        {children}
      </div>
    </article>
  );
}
