"use client";

import { useEffect, useState } from "react";
import { downloadIcs, mapsUrl } from "@/lib/calendar-links";
import { daysUntil } from "@/lib/concerts";
import { trackConcert } from "@/lib/concerts/track";
import styles from "./ConcertList.module.css";

export type RailConcert = {
  id: string;
  title: string;
  lineup: string[];
  startsAt: string;
  day: string;
  month: string;
  year: string;
  weekday: string;
  time: string;
  timeTba: boolean;
  doors: string | null;
  city: string;
  venue: string;
  ticketUrl: string;
  ageLimit: string | null;
  soldOut: boolean;
};

type Props = {
  concerts: RailConcert[];
  allEventsUrl: string;
};

function countdownLabel(startsAt: string, now: number): string {
  const days = daysUntil(startsAt, now);
  if (days <= 0) return "Bugün";
  return days === 1 ? "Yarın" : `${days} gün kaldı`;
}

function byMonth(concerts: RailConcert[]) {
  const groups = new Map<string, RailConcert[]>();
  for (const concert of concerts) {
    const key = `${concert.month} ${concert.year}`;
    groups.set(key, [...(groups.get(key) ?? []), concert]);
  }
  return Array.from(groups);
}

export function ConcertList({ concerts, allEventsUrl }: Props) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
  }, []);

  return (
    <div className={styles.wrap}>
      {byMonth(concerts).map(([month, items]) => (
        <section key={month} className={styles.group} aria-label={month}>
          <h2 className={styles.month}>{month}</h2>
          <ul>
            {items.map((c) => (
              <li key={c.id} className={styles.row}>
                <p className={styles.date}>
                  <span className={styles.day}>{c.day}</span>
                  <span>{c.weekday}</span>
                </p>

                <div className={styles.place}>
                  <h3>{c.city}</h3>
                  <p>{c.venue}</p>
                  {c.lineup.length > 1 ? <p>{c.lineup.join(" · ")}</p> : null}
                </div>

                <p className={styles.when}>
                  <span>{c.time}</span>
                  <span>{[c.doors && `Kapı ${c.doors}`, c.ageLimit].filter(Boolean).join(" · ")}</span>
                  {now ? <span>{countdownLabel(c.startsAt, now)}</span> : null}
                </p>

                <div className={styles.actions}>
                  {c.ticketUrl ? (
                    <a
                      href={c.ticketUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn ${c.soldOut ? "btn-line" : ""}`}
                      onClick={() => trackConcert(c.id, "ticket")}
                      onAuxClick={() => trackConcert(c.id, "ticket")}
                    >
                      {c.soldOut ? "TÜKENDİ" : "BİLET AL"}
                    </a>
                  ) : (
                    <span className={styles.soon}>Bilet bilgisi yakında</span>
                  )}
                  <button
                    type="button"
                    className={styles.tool}
                    onClick={() => {
                      trackConcert(c.id, "calendar");
                      downloadIcs(c);
                    }}
                  >
                    Takvime ekle
                  </button>
                  <a
                    className={styles.tool}
                    href={mapsUrl(c)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackConcert(c.id, "maps")}
                  >
                    Yol tarifi
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <a className="editorial-link" href={allEventsUrl} target="_blank" rel="noopener noreferrer">
        BUBİLET’TE TÜM ETKİNLİKLER
      </a>
    </div>
  );
}
