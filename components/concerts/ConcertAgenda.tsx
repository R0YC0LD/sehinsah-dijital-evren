"use client";

import Link from "next/link";
import type { RailConcert } from "@/components/concerts/ConcertList";
import { trackConcert } from "@/lib/concerts/track";
import styles from "./ConcertAgenda.module.css";

const LIMIT = 5;

/** Ana sayfadaki kısa tarih listesi. */
export function ConcertAgenda({ concerts }: { concerts: RailConcert[] }) {
  return (
    <div className={styles.agenda}>
      <h2 className={`display ${styles.title}`} data-split>
        SAHNE
      </h2>
      <ul>
        {concerts.slice(0, LIMIT).map((c) => (
          <li key={c.id}>
            <p className={styles.date}>
              <span>{c.day}</span>
              {c.month}
            </p>
            <p className={styles.place}>
              <strong>{c.city}</strong>
              {c.venue}
            </p>
            {c.ticketUrl ? (
              <a
                href={c.ticketUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.ticket}
                aria-label={`${c.city}, ${c.day} ${c.month}: ${c.soldOut ? "tükendi" : "bilet al"}`}
                onClick={() => trackConcert(c.id, "ticket")}
              >
                {c.soldOut ? "TÜKENDİ" : "BİLET"}
              </a>
            ) : null}
          </li>
        ))}
      </ul>
      <Link href="/konserler" className="editorial-link">
        TÜM TARİHLER
      </Link>
    </div>
  );
}
