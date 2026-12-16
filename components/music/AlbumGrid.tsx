"use client";

import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AlbumCard } from "@/components/music/AlbumCard";
import { AlbumFilters, type AlbumFilter } from "@/components/music/AlbumFilters";
import { AlbumQuickView } from "@/components/music/AlbumQuickView";
import { siteConfig } from "@/data/site";
import { releaseSlug } from "@/lib/release/slug";
import type { MusicCatalog } from "@/lib/spotify/types";
import { ExternalLink } from "@/components/ui/ExternalLink";
import styles from "./AlbumGrid.module.css";

const PAGE = 12;

type Props = {
  catalog: MusicCatalog;
};

export function AlbumGrid({ catalog }: Props) {
  const [filter, setFilter] = useState<AlbumFilter>("all");
  const [year, setYear] = useState<string>("all");
  const [visible, setVisible] = useState(PAGE);
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);

  const years = useMemo(() => {
    const set = new Set(
      catalog.releases.map((r) => r.releaseYear).filter(Boolean),
    );
    return Array.from(set).sort((a, b) => (a < b ? 1 : -1));
  }, [catalog.releases]);

  const hrefs = useMemo(
    () => new Map(catalog.releases.map((r) => [r.id, `/muzik/${releaseSlug(r, catalog.releases)}`])),
    [catalog.releases],
  );

  const items = useMemo(() => {
    let list =
      filter === "album"
        ? catalog.albums
        : filter === "single"
          ? catalog.singles
          : catalog.releases;
    if (year !== "all") list = list.filter((r) => r.releaseYear === year);
    const needle = query.trim().toLocaleLowerCase("tr");
    if (needle) list = list.filter((r) => r.name.toLocaleLowerCase("tr").includes(needle));
    return list.filter((r) => r.verified);
  }, [catalog, filter, year, query]);

  if (!catalog.releases.length) {
    return (
      <div className={`panel ${styles.fallback}`}>
        <p className={`display ${styles.fallbackTitle}`}>{siteConfig.music.fallbackTitle}</p>
        <p>{siteConfig.music.fallbackMessage}</p>
        <ExternalLink href={siteConfig.links.spotifyArtist} className={styles.fallbackCta}>
          {siteConfig.music.fallbackCta}
        </ExternalLink>
      </div>
    );
  }

  const shown = items.slice(0, visible);
  const active = items.find((a) => a.id === activeId) ?? null;

  return (
    <div>
      {years.length > 1 ? (
        <div className={styles.years} role="list" aria-label="Yıl filtresi">
          <button
            type="button"
            className={`${styles.year} ${year === "all" ? styles.yearActive : ""}`}
            onClick={() => {
              setYear("all");
              setVisible(PAGE);
            }}
          >
            TÜMÜ
          </button>
          {years.map((y) => (
            <button
              key={y}
              type="button"
              role="listitem"
              className={`${styles.year} ${year === y ? styles.yearActive : ""}`}
              onClick={() => {
                setYear(y);
                setVisible(PAGE);
              }}
            >
              {y}
            </button>
          ))}
        </div>
      ) : null}

      <input
        type="search"
        className={styles.search}
        placeholder="Albüm veya şarkı ara"
        aria-label="Diskografide ara"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setVisible(PAGE);
        }}
      />

      <div className={styles.toolbar}>
        <AlbumFilters
          value={filter}
          onChange={(v) => {
            setFilter(v);
            setVisible(PAGE);
          }}
        />
        {items.length > visible ? (
          <button
            type="button"
            className={styles.more}
            onClick={() => setVisible((n) => n + PAGE)}
          >
            DAHA FAZLA GÖSTER
          </button>
        ) : null}
      </div>

      {items.length ? null : <p className={styles.none}>Bu aramaya uyan yayın yok.</p>}

      <div key={`${filter}-${year}`} className={styles.grid}>
        {shown.map((album) => (
          <AlbumCard
            key={album.id}
            album={album}
            href={hrefs.get(album.id) ?? `/muzik/${album.id}`}
            onOpen={() => setActiveId(album.id)}
          />
        ))}
      </div>

      {active && typeof document !== "undefined"
        ? createPortal(
            <AlbumQuickView
              album={active}
              pageHref={hrefs.get(active.id) ?? `/muzik/${active.id}`}
              onClose={() => setActiveId(null)}
            />,
            document.body,
          )
        : null}
    </div>
  );
}
