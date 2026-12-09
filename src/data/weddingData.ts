// ============================================================
// Wedding Data — edit all couple details here
// ============================================================

export const couple = {
  groomName: "Ken Fani",
  brideName: "Firdaus",
  groomInitial: "K",
  brideInitial: "F",
  monogram: "K & F",
  weddingDate: new Date("2026-12-21T09:00:00"),
  weddingDateFormatted: "21 · 12 · 26",
  venue: "Kediaman Mempelai Wanita",
  location: "Purbalingga, Indonesia",
  venueAddress: "Grecol RT. 05 / RW. 04, Kec. Kalimanah, Kab. Purbalingga, Jawa Tengah",
  googleMapsUrl:
    "https://maps.app.goo.gl/jsTvoRHSx9C5cZMo9",
  ceremonyTime: "09:00",
  receptionTime: "13:30",
};

export const schedule = [
  { time: "13:30", label: "Guest Arrival & Aperitivo" },
  { time: "14:00", label: "Wedding Ceremony" },
  { time: "15:00", label: "Champagne Toast & Garden Stroll" },
  { time: "17:30", label: "Reception Dinner" },
  { time: "20:00", label: "First Dance & Live Music" },
  { time: "23:00", label: "Evening Celebration" },
];

export const dressCode = {
  label: "",
  palette: [
    { name: "Dusty Pink", hex: "#C9A49A" },
    { name: "Sage Green", hex: "#b1b7a2" },
    { name: "Almond", hex: "#EFDECD" },
  ],
};

export const storyVideo = {
  // Isi dengan URL publik Cloudflare R2 (mis. "https://pub-xxxx.r2.dev/our-story.mp4")
  // atau set NEXT_PUBLIC_STORY_VIDEO_URL di .env.local / Vercel Environment Variables
  src: "https://r2.phasapps.web.id/videos/ken-wedding.mp4",
  poster: "/images/thumbnail.png", // Opsional: "/images/video-cover.jpg"
  caption: "Our Story Film",
};

export const storyMilestones = [
  {
    id: 1,
    image:
      "/images/ijo1.png",
    tilt: -3,
  },
  {
    id: 2,
    image:
      "/images/ijo2.png",
    tilt: 2,
  },
  {
    id: 3,
    image:
      "/images/ijo3.png",
    tilt: -2,
  },
  {
    id: 4,
    image:
      "/images/ijo4.png",
    tilt: 3,
  },
  {
    id: 5,
    image:
      "/images/ijo5.png",
    tilt: -1,
  },
];

export const countdownPhotos = [
  "/images/ijo1.png",
  "/images/ijo2.png",
];

export const rsvpDeadline = "Répondez S'il Vous Plaît";
export const rsvpContact = "wedding@kenfaniandfirdaus.com";

export const bankAccounts = [
  "Tanpa mengurangi rasa hormat, bagi Bapak/Ibu/Saudara/i yang ingin memberikan tanda kasih untuk kami, dapat melalui:",
  "-",
  "Bank Jago · 100410197013",
  "Dana · 0895422796544",
  "a.n. Ken Zahidah Fani'Immaahiya",
];

// TypeScript interfaces for RSVP — ready to swap localStorage for Supabase
export interface RsvpEntry {
  id: string;
  guestName: string;
  attending: boolean;
  guestCount: number;
  wishes: string;
  submittedAt: string;
}
