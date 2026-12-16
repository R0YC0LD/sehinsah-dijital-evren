"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { EntropyBrain } from "@/components/easteregg/EntropyBrain";
import { EntropyMenuProgress } from "@/components/easteregg/EntropyMenuProgress";
import { PlatformLinks } from "@/components/platforms/PlatformLinks";
import { ChaosToggle } from "@/components/ui/ChaosToggle";
import { CoverImage } from "@/components/ui/CoverImage";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { InstallButton, NotifyButton } from "@/components/notify/NotifyButton";
import { siteConfig } from "@/data/site";
import styles from "./InteractiveMenu.module.css";

type Props = {
  open: boolean;
  onClose: () => void;
  onStopAudio?: () => void;
  latest?: { name: string; imageUrl: string; href: string } | null;
};

export function InteractiveMenu({ open, onClose, onStopAudio, latest }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const firstRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (open) {
      onStopAudio?.();
      firstRef.current?.focus();
      wasOpen.current = true;
    } else if (wasOpen.current) {
      document.getElementById("menu-trigger")?.focus();
      wasOpen.current = false;
    }
    return () => document.body.classList.remove("menu-open");
  }, [open, onStopAudio]);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !rootRef.current) return;
      const items = rootRef.current.querySelectorAll<HTMLElement>(
        'a, button, input, [tabindex]:not([tabindex="-1"])',
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const go = (href: string) => {
    onClose();
    if (href !== pathname) router.push(href);
  };

  return (
    <div
      ref={rootRef}
      id="interactive-menu"
      className={`${styles.menu} ${open ? styles.open : ""}`}
      aria-hidden={!open}
    >
      <nav className={styles.nav} aria-label="Site menüsü">
        <ul>
          {siteConfig.nav.map((item, i) => (
            <li key={item.id}>
              <button
                ref={i === 0 ? firstRef : undefined}
                type="button"
                className={`display ${styles.link}`}
                aria-current={item.href === pathname ? "page" : undefined}
                onClick={() => go(item.href)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {latest ? (
        <Link href={latest.href} className={styles.latest} onClick={onClose}>
          <span className={styles.art}>
            <CoverImage src={latest.imageUrl} alt="" size="lg" sizes="40vw" />
          </span>
          <span>Son yayın</span>
          <strong className="display">{latest.name}</strong>
        </Link>
      ) : null}

      <div className={styles.footer}>
        <PlatformLinks variant="all" placement="menu" />
        <div className={styles.metaRow}>
          <ExternalLink href={siteConfig.links.bubilet}>BUBİLET</ExternalLink>
          <NotifyButton className={styles.metaButton} label="BİLDİRİMLER" />
          <InstallButton className={styles.metaButton} label="UYGULAMAYI YÜKLE" />
          <ChaosToggle />
          <EntropyMenuProgress />
          <Link href="/admin" className={styles.adminLink} onClick={onClose}>
            yönetim
          </Link>
          <EntropyBrain id="menu-preview-corner" />
        </div>
      </div>
    </div>
  );
}
