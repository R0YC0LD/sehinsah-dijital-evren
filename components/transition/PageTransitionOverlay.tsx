"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { siteConfig } from "@/data/site";
import { MORPH_CLASS, PAGE_REVEAL_EVENT } from "@/lib/transitionEvents";
import styles from "./PageTransitionOverlay.module.css";

export function PageTransitionOverlay() {
  const pathname = usePathname();
  const prevPathname = useRef(pathname);
  const [active, setActive] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (prevPathname.current === pathname) return;
    prevPathname.current = pathname;
    if (reduced || document.documentElement.classList.contains(MORPH_CLASS)) return;

    setActive(true);
  }, [pathname, reduced]);

  // Harfler yükselip çıkar, ardından yeşil bant yukarı toplanır.
  useLayoutEffect(() => {
    if (!active || !root.current) return;
    const context = gsap.context(() => {
      gsap
        .timeline({ onComplete: () => setActive(false) })
        .from("[data-letter]", { yPercent: 115, duration: 0.45, stagger: 0.03, ease: "expo.out" })
        .to("[data-letter]", { yPercent: -125, duration: 0.3, stagger: 0.02, ease: "expo.in" }, "+=0.05")
        .call(() => void window.dispatchEvent(new Event(PAGE_REVEAL_EVENT)))
        .to("[data-band]", { scaleY: 0, duration: 0.6, ease: "expo.inOut" }, "-=0.1");
    }, root.current);
    return () => context.revert();
  }, [active, pathname]);

  if (!active) return null;

  return (
    <div ref={root} className={styles.curtain} aria-hidden="true">
      <div className={styles.band} data-band />
      <span className={`display ${styles.word}`}>
        {Array.from(siteConfig.displayName).map((letter, index) => (
          <span key={index} data-letter>
            {letter}
          </span>
        ))}
      </span>
    </div>
  );
}
