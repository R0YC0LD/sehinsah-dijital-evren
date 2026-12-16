"use client";

import Link from "next/link";
import { EntropyBrain } from "@/components/easteregg/EntropyBrain";
import { siteConfig } from "@/data/site";
import styles from "./HeroSection.module.css";

export function HeroSection() {
  return (
    <section id="hero" className={styles.hero} aria-label="Ana sayfa">
      <h1 className={`display ${styles.name}`} data-split>{siteConfig.displayName}</h1>

      <div className={styles.foot}>
        <p className={styles.lines}>
          <span>{siteConfig.hero.lineOne}</span>
          <span>{siteConfig.hero.lineTwo}</span>
        </p>
        <div className={styles.actions}>
          <Link href="/muzik" className="btn">
            {siteConfig.hero.cta}
          </Link>
        </div>
      </div>
      <EntropyBrain id="hero-lower-left" />
    </section>
  );
}
