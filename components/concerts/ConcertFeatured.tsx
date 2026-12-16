"use client";

import { useEffect, useState } from "react";
import type { RailConcert } from "@/components/concerts/ConcertList";
import { downloadIcs, googleCalendarUrl, mapsUrl } from "@/lib/calendar-links";
import { daysUntil } from "@/lib/concerts";
import { trackConcert } from "@/lib/concerts/track";
import { shareOrCopy } from "@/lib/share";
import styles from "./ConcertFeatured.module.css";

type Props = {
  concert: RailConcert;
};

type Parts = { days: number; hours: number; minutes: number; seconds: number };

function split(ms: number): Parts {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Sıradaki konser: büyük tarih, canlı geri sayım, bilet ve takvime ekle / yol tarifi eylemleri. */
export function ConcertFeatured({ concert }: Props) {
  const [now, setNow] = useState<number | null>(null);
  const [note, setNote] = useState("");

  useEffect(() => {
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const diff = now === null ? null : new Date(concert.startsAt).getTime() - now;
  const started = diff !== null && diff <= 0;
  const parts = diff !== null && diff > 0 ? split(diff) : null;
  // Saat açıklanmadıysa saniye saymak yanıltır: yalnızca gün gösterilir.
  const daysLeft = concert.timeTba && now !== null ? daysUntil(concert.startsAt, now) : null;

  const share = async () => {
    trackConcert(concert.id, "share");
    const result = await shareOrCopy(`${window.location.origin}/konserler`, concert.title);
    if (result === "copied") {
      setNote("Bağlantı kopyalandı");
      window.setTimeout(() => setNote(""), 1800);
    }
  };

  const remaining = concert.timeTba
    ? daysLeft === null
      ? ""
      : daysLeft <= 0
        ? "Bugün"
        : `${daysLeft} gün kaldı`
    : started
      ? "Konser başladı"
      : parts
        ? `${parts.days ? `${parts.days} gün ` : ""}${pad(parts.hours)}:${pad(parts.minutes)}:${pad(parts.seconds)} kaldı`
        : "";

  return (
    <article className={styles.panel} aria-label={`Sıradaki konser: ${concert.title}`}>
      <p className={styles.date}>
        <span className={`display ${styles.day}`} data-split>{concert.day}</span>
        <span>
          {concert.month} {concert.year}, {concert.weekday}
        </span>
      </p>

      <div className={styles.main}>
        <h2 className={`display ${styles.city}`} data-split>{concert.city}</h2>
        <p className={styles.venue}>{concert.venue}</p>
        {concert.lineup.length > 1 ? <p className={styles.venue}>{concert.lineup.join(" · ")}</p> : null}
        <p className={styles.facts}>
          {[concert.time, concert.doors && `Kapı ${concert.doors}`, concert.ageLimit, concert.soldOut && "Tükendi"]
            .filter(Boolean)
            .join(" · ")}
        </p>
        <p className={styles.remaining} role="timer">
          {remaining}
        </p>

        <div className={styles.actions}>
          {concert.ticketUrl ? (
            <a
              href={concert.ticketUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              onClick={() => trackConcert(concert.id, "ticket")}
              onAuxClick={() => trackConcert(concert.id, "ticket")}
            >
              {concert.soldOut ? "BUBİLET’TE GÖR" : "BİLET AL"}
            </a>
          ) : (
            <span className={styles.facts}>Bilet bilgisi yakında</span>
          )}
          <button
            type="button"
            className={styles.tool}
            onClick={() => {
              trackConcert(concert.id, "calendar");
              downloadIcs(concert);
            }}
          >
            Takvime ekle
          </button>
          <a
            className={styles.tool}
            href={googleCalendarUrl(concert)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConcert(concert.id, "calendar")}
          >
            Google Takvim
          </a>
          <a
            className={styles.tool}
            href={mapsUrl(concert)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConcert(concert.id, "maps")}
          >
            Yol tarifi
          </a>
          <button type="button" className={styles.tool} onClick={share}>
            Paylaş
          </button>
        </div>
        <p className={styles.facts} aria-live="polite">
          {note}
        </p>
      </div>
    </article>
  );
}
