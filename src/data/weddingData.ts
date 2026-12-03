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
  src: "https://youtu.be/GxldQ9eX2wo?si=DOIM9kJ-wBf2kTfo", // Contoh: "/videos/our-story.mp4"
  poster: "/images/download.jpg", // Opsional: "/images/video-cover.jpg"
  caption: "Our Story Film",
};

export const storyMilestones = [
  {
    id: 1,
    year: "20xx",
    caption: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image:
      "/images/pic-1.png",
    tilt: -3,
  },
  {
    id: 2,
    year: "20xx",
    caption: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image:
      "/images/pic-3.png",
    tilt: 2,
  },
  {
    id: 3,
    year: "20xx",
    caption: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image:
      "/images/pic-2.png",
    tilt: -2,
  },
  {
    id: 4,
    year: "20xx",
    caption: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image:
      "/images/pic-4.png",
    tilt: 3,
  },
  {
    id: 5,
    year: "20xx",
    caption: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image:
      "/images/pic1.png",
    tilt: -1,
  },
];

export const rsvpDeadline = "Répondez S'il Vous Plaît";
export const rsvpContact = "wedding@kenfaniandfirdaus.com";

export const bankAccounts = [
  "BCA · 1234 5678 90 a.n. Ken Fani",
  "Mandiri · 0987 6543 21 a.n. Firdaus",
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
