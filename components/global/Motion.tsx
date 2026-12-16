"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { MORPH_CLASS } from "@/lib/transitionEvents";

gsap.registerPlugin(ScrollTrigger, SplitText);

// Sayfa geçişinde perde kalkana kadar başlıklar bekler.
const CURTAIN_DELAY = 0.55;

/** Kelimeler yükselir: başlık harfleri alttan gelir, kapaklar açılır, fotoğraflar kayar. */
export function Motion() {
  const pathname = usePathname();
  const firstPath = useRef(pathname);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (document.documentElement.classList.contains(MORPH_CLASS)) return;

    const delay = firstPath.current === pathname ? 0.1 : CURTAIN_DELAY;
    firstPath.current = "";
    const cleanups: Array<() => void> = [];
    let cancelled = false;
    let context: gsap.Context | undefined;

    void document.fonts.ready.then(() => {
      if (cancelled) return;
      context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          const split = SplitText.create(el, { type: "words,chars", mask: "words", wordsClass: "split-word" });
          gsap.from(split.chars, {
            yPercent: 115,
            duration: 1.05,
            delay,
            ease: "expo.out",
            stagger: Math.min(0.045, 0.5 / split.chars.length),
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          });
          cleanups.push(() => split.revert());
        });

        const covers = gsap.utils.toArray<HTMLElement>("[data-clip]");
        gsap.set(covers, { clipPath: "inset(100% 0 0 0)" });
        ScrollTrigger.batch(covers, {
          start: "top 92%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, {
              clipPath: "inset(0% 0 0 0)",
              duration: 1.1,
              delay,
              ease: "expo.inOut",
              stagger: 0.09,
              clearProps: "clipPath",
            }),
        });

        gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
          const amount = Number(el.dataset.speed);
          gsap.fromTo(
            el,
            { yPercent: amount },
            {
              yPercent: -amount,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        if (window.matchMedia("(pointer: fine)").matches) {
          gsap.utils.toArray<HTMLElement>(".btn").forEach((el) => {
            const x = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
            const y = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
            const move = (e: PointerEvent) => {
              const r = el.getBoundingClientRect();
              x((e.clientX - r.left - r.width / 2) * 0.18);
              y((e.clientY - r.top - r.height / 2) * 0.28);
            };
            const leave = () => {
              x(0);
              y(0);
            };
            el.addEventListener("pointermove", move);
            el.addEventListener("pointerleave", leave);
            cleanups.push(() => {
              el.removeEventListener("pointermove", move);
              el.removeEventListener("pointerleave", leave);
            });
          });
        }
      });
    });

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
      context?.revert();
    };
  }, [pathname]);

  return null;
}
