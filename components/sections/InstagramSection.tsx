"use client";

import { EntropyBrain } from "@/components/easteregg/EntropyBrain";
import { PlatformLinks } from "@/components/platforms/PlatformLinks";
import { MediaImage } from "@/components/ui/MediaImage";
import { siteConfig } from "@/data/site";
import { useMagnetic } from "@/hooks/useMagnetic";
import styles from "./InstagramSection.module.css";

export function InstagramSection() {
  const ctaRef = useMagnetic<HTMLAnchorElement>({ strength: 0.25, maxOffset: 9, radius: 1.6 });

  return (
    <section
      id="instagram"
      className={`section-shell ${styles.section}`}
      aria-label="Instagram"
    >

      <div className={`section-content ${styles.content}`}>
        <div className={styles.copy}>
          <h2 className={`display ${styles.title}`} data-split>{siteConfig.instagram.title}</h2>
          <p className={styles.handle}>{siteConfig.instagram.username}</p>
          <a
            ref={ctaRef}
            href={siteConfig.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`editorial-link ${styles.cta}`}
          >
            {siteConfig.instagram.cta}
          </a>
          <div className={styles.socialRow}>
            <PlatformLinks variant="social" placement="social-section" />
          </div>
        </div>

        <a
          href={siteConfig.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.photo}
          data-clip
          aria-label="Şehinşah Instagram profiline git (yeni sekme)"
        >
          <MediaImage
            src={siteConfig.media.instagram}
            alt="Şehinşah Instagram profil görseli"
            width={640}
            height={640}
            className={styles.img}
          />
        </a>
      </div>
      <EntropyBrain id="instagram-ring-side" />
    </section>
  );
}
