"use client";

import { useEffect, useState } from "react";
import { ConcertFeatured } from "@/components/concerts/ConcertFeatured";
import { ConcertList, type RailConcert } from "@/components/concerts/ConcertList";
import styles from "@/components/concerts/ConcertSection.module.css";
import Link from "next/link";
import { NotifyButton } from "@/components/notify/NotifyButton";
import { isUpcoming } from "@/lib/concerts";

type Props = {
  concerts: RailConcert[];
  allEventsUrl: string;
  title: string;
  variant: "page" | "next";
};

/**
 * Bölüm, tarayıcıda şu anki zamana göre yeniden süzülür: sayfa statik/ISR üretildikten sonra
 * tarihi geçen bir konser kalırsa gizlenir (sıradaki konser otomatik bir sonrakine geçer);
 * hiç konser kalmazsa bölümün tamamı kaybolur (boş/eski veri göstermez).
 */
export function ConcertCalendar({ concerts, allEventsUrl, title, variant }: Props) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
  }, []);

  const visible = now === null ? concerts : concerts.filter((c) => isUpcoming(c, now));
  if (!visible.length && variant === "next") return null;

  const [next, ...rest] = visible;

  return (
    <section id="takvim" className={`section-shell ${styles.section} ${variant === "page" ? styles.page : ""}`} aria-label="Konser takvimi">

      <div className={`section-content ${styles.content}`}>
        {variant === "page" ? <h1 className="sr-only">{title}</h1> : null}

        {next ? (
          <ConcertFeatured key={next.id} concert={next} />
        ) : (
          <p className={styles.empty}>Şu an açıklanmış konser yok. Yeni tarih eklendiğinde burada görünür.</p>
        )}

        {variant === "next" ? (
          <Link href="/konserler" className={`editorial-link ${styles.allLink}`}>
            DİĞER TARİHLER
          </Link>
        ) : (
          <>
            <NotifyButton className={`editorial-link ${styles.allLink}`} label="YENİ KONSER OLUNCA HABER VER" />
            {rest.length ? <ConcertList concerts={rest} allEventsUrl={allEventsUrl} /> : null}
          </>
        )}
      </div>
    </section>
  );
}
