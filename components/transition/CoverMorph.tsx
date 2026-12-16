"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { MORPH_CLASS } from "@/lib/transitionEvents";

const TIMEOUT_MS = 1500;

/** data-cover taşıyan bağlantılarda kapağı hedef sayfadaki büyük kapağa dönüştürür. */
export function CoverMorph() {
  const router = useRouter();
  const pathname = usePathname();
  const done = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!done.current) return;
    const target = document.querySelector<HTMLElement>("[data-cover-target]");
    if (target) target.style.viewTransitionName = "cover";
    done.current();
    done.current = null;
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const link = (event.target as Element).closest?.<HTMLAnchorElement>("a[data-cover]");
      const image = link?.querySelector("img");
      if (!link || !image) return;

      event.preventDefault();
      event.stopPropagation();
      document.documentElement.classList.add(MORPH_CLASS);
      image.style.viewTransitionName = "cover";

      const transition = document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            image.style.viewTransitionName = "";
            done.current = resolve;
            window.setTimeout(resolve, TIMEOUT_MS);
            router.push(link.pathname);
          }),
      );
      void transition.finished.finally(() => {
        document.documentElement.classList.remove(MORPH_CLASS);
        document
          .querySelectorAll<HTMLElement>("[data-cover-target]")
          .forEach((el) => (el.style.viewTransitionName = ""));
      });
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return null;
}
