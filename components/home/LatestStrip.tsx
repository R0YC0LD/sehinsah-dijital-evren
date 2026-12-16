import Link from "next/link";
import { CoverImage } from "@/components/ui/CoverImage";
import { releaseSlug } from "@/lib/release/slug";
import { formatReleaseDate, releaseTypeLabel } from "@/lib/release/format";
import type { MusicCatalog } from "@/lib/spotify/types";
import styles from "./LatestStrip.module.css";

type Props = {
  catalog: MusicCatalog;
  /** Son yayının yanında duran sütun (konser tarihleri). */
  children?: React.ReactNode;
};

export function LatestStrip({ catalog, children }: Props) {
  const latest = catalog.latestRelease?.verified === true ? catalog.latestRelease : null;
  const href = (r: MusicCatalog["releases"][number]) => `/muzik/${releaseSlug(r, catalog.releases)}`;
  const albums = catalog.releases.filter((r) => r.verified && r.imageUrl && (r.albumType === "album" || (r.totalTracks ?? 0) >= 5));

  return (
    <section className={`section-shell ${styles.section}`} aria-label="Yayınlar ve konserler">
      <div className="section-content">
        <div className={styles.front}>
          {latest ? (
            <div className={styles.latest}>
              <Link href={href(latest)} data-cover data-clip className={styles.cover} aria-label={`${latest.name} sayfası`}>
                <CoverImage src={latest.imageUrl} alt={`${latest.name} kapağı`} size="lg" sizes="(max-width: 899px) 90vw, 50vw" />
              </Link>
              <div className={styles.info}>
                <div>
                  <h2 className={`display ${styles.title}`} data-split>{latest.name}</h2>
                  <p className={styles.meta}>
                    Son yayın, {formatReleaseDate(latest.releaseDate)}. {releaseTypeLabel(latest)}.
                  </p>
                </div>
                <Link href={href(latest)} className="btn">
                  DİNLE VE İZLE
                </Link>
              </div>
            </div>
          ) : null}
          {children}
        </div>

        {albums.length ? (
          <div className={styles.shelf}>
            <h2 className="sr-only">Albümler</h2>
            <ul>
              {albums.map((album) => (
                <li key={album.id}>
                  <Link href={href(album)} data-cover>
                    <span className={styles.art} data-clip>
                      <CoverImage src={album.imageUrl} alt={`${album.name} kapağı`} size="md" sizes="(max-width: 899px) 60vw, 20vw" />
                    </span>
                    <span className={styles.albumName}>{album.name}</span>
                    <span className={styles.year}>{album.releaseYear}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/muzik" className={`editorial-link ${styles.all}`}>
              TÜM YAYINLAR
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
