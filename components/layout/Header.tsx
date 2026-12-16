"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site";
import styles from "./Header.module.css";

type Props = {
  menuOpen: boolean;
  onMenuToggle: () => void;
};

export function Header({ menuOpen, onMenuToggle }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (Math.abs(y - last) < 4) return;
      setHidden(y > 480 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = siteConfig.nav.filter((item) => item.id !== "hero");

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.scrolled : ""}  ${menuOpen ? styles.menuOpen : ""} ${hidden && !menuOpen ? styles.hidden : ""}`}
    >
      <Link href="/" className={`display ${styles.brand}`}>
        {siteConfig.displayName}
      </Link>

      <nav className={styles.nav} aria-label="Ana menü">
        {links.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            aria-current={pathname.startsWith(item.href) ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <a
        href={siteConfig.links.bubilet}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.ticket}
      >
        BİLET AL
      </a>

      <button
        type="button"
        id="menu-trigger"
        className={styles.menuBtn}
        aria-expanded={menuOpen}
        aria-controls="interactive-menu"
        aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
        onClick={onMenuToggle}
      >
        <span />
        <span />
      </button>
    </header>
  );
}
