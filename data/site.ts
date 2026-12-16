const isOfficial = false;
const TARGET_ARTIST_ID = "0FUsrstJwmg4WVHQMTYuUA";

export const siteConfig = {
  artistName: "ŞEHİNŞAH",
  displayName: "Şehinşah",
  isOfficial,
  title: isOfficial ? "Şehinşah — Resmî Web Sitesi" : "Şehinşah — Web Sitesi",
  description:
    "Şehinşah’ın müzik, sahne ve dijital dünyasına açılan deneyimsel internet sitesi.",
  targetArtistId: TARGET_ARTIST_ID,
  hero: {
    lineOne: "KELİMELER YÜKSELİR.",
    lineTwo: "BEDEN DÜŞER.",
    cta: "DİNLE",
  },
  music: {
    title: "MÜZİK",
    subtitle: "Güncel yayınlar, kısa önizlemeler ve diskografi.",
    listenLabel: "DİNLE",
    popularTitle: "GÜNCEL DİNLEME",
    popularSubtitle: "Şehinşah’ın resmî müzik sayfasını burada dinle.",
    openCta: "SPOTIFY’DA AÇ",
    discographyTitle: "DİSKOGRAFİ",
    featuredTitle: "ÖNE ÇIKAN KISA ÖNİZLEMELER",
    latestTitle: "SON YAYIN",
    randomTitle: "BUGÜN NE DİNLESEM?",
    randomCta: "ŞARKIYA GİT",
    fallbackTitle: "DİSKOGRAFİ YENİLENİYOR",
    fallbackMessage: "Şehinşah’ın güncel müzik sayfasını aç.",
    fallbackCta: "MÜZİK SAYFASINI AÇ",
    enableAudioLabel: "SES ÖNİZLEMELERİNİ AÇ",
    noPreview: "ÖNİZLEME YOK",
  },
  tickets: {
    label: "Bubilet",
    url: "https://www.bubilet.com.tr/sanatci/sehinsah",
  },
  calendar: {
    title: "KONSER TAKVİMİ",
    subtitle: "Yaklaşan konserler ve etkinlikler. Tarihini seç, biletini al.",
  },
  store: {
    title: "MAĞAZA",
    subtitle: "Şehinşah’ın giyim koleksiyonu.",
    emptyTitle: "MAĞAZA ÇOK YAKINDA",
    emptyMessage: "Yeni koleksiyon parçaları çok yakında burada olacak.",
    sizeLabel: "BEDEN",
    detailCta: "DETAYLARI GÖR",
    closeLabel: "KAPAT",
    outOfStock: "STOKTA YOK",
  },
  instagram: {
    title: "AKIŞIN DIŞINA ÇIK",
    username: "@sehinsah",
    cta: "INSTAGRAM’A GİT",
    url: "https://www.instagram.com/sehinsah/",
  },
  final: {
    lineOne: "DÜŞÜŞ BİTMEDİ.",
    lineTwo: "YALNIZCA SAYFA SONA ERDİ.",
    backToTop: "BAŞA DÖN",
  },
  loading: {
    enabled: false,
    mode: "provided-video" as const,
    showOncePerSession: true,
    sessionKey: "sehinsah-video-intro-v3",
    startTime: 0.05,
    finaleTime: 9.65,
    minVisibleMs: 2400,
    maxVisibleMs: 5500,
    canPlayTimeoutMs: 1400,
    exitDuration: 0.44,
    showOnInitialDocumentLoad: true,
    showOnInternalNavigation: false,
    loaderSegments: [
      { from: 0.05, to: 0.9, playbackRate: 1.45 },
      { from: 0.9, to: 7.8, playbackRate: 1.9 },
      { from: 7.8, to: 9.65, playbackRate: 2.25 },
    ],
    assets: {
      source: "/media/loading/sehinsah-entropi-loader-source.mp4",
      desktopMp4: "/media/loading/sehinsah-entropi-loader.mp4",
      mobileMp4: "/media/loading/sehinsah-entropi-loader-mobile.mp4",
      webm: "/media/loading/sehinsah-entropi-loader.webm",
      poster: "/media/loading/sehinsah-entropi-loader-poster.webp",
    },
  },
  links: {
    spotifyArtist: `https://open.spotify.com/intl-tr/artist/${TARGET_ARTIST_ID}`,
    appleMusicArtist:
      "https://music.apple.com/tr/artist/%C5%9Fehin%C5%9Fah/736313630?l=tr",
    youtube: "https://www.youtube.com/@SEHINSAHIKARUS",
    tiktok: "https://www.tiktok.com/@sehinsahtiktok",
    bubilet: "https://www.bubilet.com.tr/sanatci/sehinsah",
    instagram: "https://www.instagram.com/sehinsah/",
  },
  spotify: {
    artistId: TARGET_ARTIST_ID,
    artistUrl: `https://open.spotify.com/intl-tr/artist/${TARGET_ARTIST_ID}`,
    embedUrl: `https://open.spotify.com/embed/artist/${TARGET_ARTIST_ID}?utm_source=generator&theme=0`,
  },
  media: {
    falling: "/media/sehinsah-falling.webp",
    bubilet: "/media/sehinsah-bubilet.webp",
    /** Sosyal paylaşım önizlemesi (OG/Twitter/JSON-LD) için PNG — crawler uyumu. */
    bubiletOg: "/media/sehinsah-bubilet.png",
    instagram: "/media/storiesdown-640.webp",
  },
  designer: {
    name: "@on_r19",
    role: "WEB DESIGNER",
    subtitle: "DESIGN & DEVELOPMENT",
    instagram: "https://www.instagram.com/on_r19",
    image: "/media/credits/on-r19.webp",
  },
  audioPreview: {
    defaultDuration: 8,
    minDuration: 5,
    maxDuration: 10,
  },
  audioGate: {
    enabled: false,
    showOncePerSession: true,
    sessionKey: "sehinsah-audio-unlocked-v1",
    requirePlaybackStartedBeforeClose: true,
  },
  audioPulse: {
    enabled: true,
    verifiedOnly: true,
  },
  nav: [
    { id: "hero", label: "ANA SAYFA", href: "/" },
    { id: "muzik", label: "MÜZİK", href: "/muzik" },
    { id: "konserler", label: "KONSERLER", href: "/konserler" },
    { id: "magaza", label: "MAĞAZA", href: "/magaza" },
    { id: "hakkinda", label: "HAKKINDA", href: "/hakkinda" },
  ],
};

export type SiteConfig = typeof siteConfig;
