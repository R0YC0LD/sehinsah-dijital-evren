"use client";

import { EntropyBrain } from "@/components/easteregg/EntropyBrain";
import { DesignerCredit } from "@/components/layout/DesignerCredit";
import { PlatformLinks } from "@/components/platforms/PlatformLinks";
import { siteConfig } from "@/data/site";
import styles from "./Footer.module.css";

export function Footer() {

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <p className={`display ${styles.brand}`} data-split>{siteConfig.displayName}</p>
        <p className={styles.year}>{new Date().getFullYear()}</p>
      </div>
      <div className={styles.footerBottom}>
        <div className={styles.platformsWrap}>
          <PlatformLinks variant="all" placement="footer" className={styles.platforms} />
        </div>
        <div className={styles.creditSlot}>
          <DesignerCredit />
        </div>
      </div>
      <EntropyBrain id="footer-credit-nearby" />
    </footer>
  );
}
