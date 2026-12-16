import type { Metadata, Viewport } from "next";
import { Anton, Barlow, Barlow_Condensed } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ConcertsProvider } from "@/components/concerts/ConcertsProvider";
import { NotifyProvider } from "@/components/notify/NotifyProvider";
import { PwaProvider } from "@/components/pwa/PwaProvider";
import { CoverMorph } from "@/components/transition/CoverMorph";
import { Motion } from "@/components/global/Motion";
import { PageFadeIn } from "@/components/transition/PageFadeIn";
import { PageTransitionOverlay } from "@/components/transition/PageTransitionOverlay";
import { siteConfig } from "@/data/site";
import { getConcerts } from "@/lib/concerts/source";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-anton",
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-barlow",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteConfig.title,
  description: siteConfig.description,
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteUrl,
    type: "website",
    locale: "tr_TR",
    images: [{ url: siteConfig.media.bubiletOg, width: 960, height: 960 }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.media.bubiletOg],
  },
  robots: { index: true, follow: true },
  applicationName: "Şehinşah",
  appleWebApp: { capable: true, title: "Şehinşah", statusBarStyle: "black-translucent" },
  formatDetection: { telephone: false },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
};

const musicGroupJsonLd = {
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  name: siteConfig.displayName,
  alternateName: [siteConfig.artistName, "Ufuk Yıkılmaz", "HSNSBBH"],
  url: siteUrl,
  image: `${siteUrl}${siteConfig.media.bubiletOg}`,
  genre: "Hip Hop",
  sameAs: [
    siteConfig.links.spotifyArtist,
    siteConfig.links.appleMusicArtist,
    siteConfig.links.youtube,
    siteConfig.links.tiktok,
    siteConfig.links.instagram,
    "https://tr.wikipedia.org/wiki/%C5%9Eehin%C5%9Fah",
    "https://en.wikipedia.org/wiki/%C5%9Eehin%C5%9Fah",
  ],
};

export const viewport: Viewport = {
  themeColor: "#09100c",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const concerts = await getConcerts();
  return (
    <html lang="tr" className={`${anton.variable} ${barlow.variable} ${barlowCondensed.variable}`}>
      <head>
        {/* Spotify iframe API + embed: bağlantıyı önceden kur (müzik başlatma kapısı hızlanır). */}
        <link rel="preconnect" href="https://open.spotify.com" crossOrigin="" />
        <link rel="preconnect" href="https://i.ytimg.com" crossOrigin="" />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(musicGroupJsonLd) }}
        />
        <PwaProvider>
          <NotifyProvider>
            <ConcertsProvider startsAt={concerts.map((c) => c.startsAt)}>
              <PageFadeIn>{children}</PageFadeIn>
            </ConcertsProvider>
          </NotifyProvider>
        </PwaProvider>
        <PageTransitionOverlay />
        <CoverMorph />
        <Motion />
        <Analytics />
      </body>
    </html>
  );
}
