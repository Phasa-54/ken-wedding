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
  venue: "Keraton Ngayogyakarta Hadiningrat",
  location: "Yogyakarta, Indonesia",
  venueAddress: "Jl. Rotowijayan No.1, Panembahan, Kec. Kraton, Kota Yogyakarta, Daerah Istimewa Yogyakarta 55131",
  googleMapsUrl:
    "https://maps.google.com/",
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
  label: "Black Tie Optional",
  palette: [
    { name: "Dusty Pink", hex: "#C9A49A" },
    { name: "Sage Green", hex: "#b1b7a2" },
    { name: "Almond", hex: "#EFDECD" },
  ],
};

export const storyVideo = {
  src: "https://youtu.be/s3ibKhkoyMU", // Contoh: "/videos/our-story.mp4"
  poster: "/images/download.jpg", // Opsional: "/images/video-cover.jpg"
  caption: "Our Story Film",
};

export const storyMilestones = [
  {
    id: 1,
    year: "2019",
    caption: "First met at a vineyard in Tuscany",
    image:
      "/images/pic3.png",
    tilt: -3,
  },
  {
    id: 2,
    year: "2020",
    caption: "Morning coffee became our favourite ritual",
    image:
      "/images/pic2.png",
    tilt: 2,
  },
  {
    id: 3,
    year: "2022",
    caption: 'Said "yes" under the stars in Positano',
    image:
      "/images/pic4.png",
    tilt: -2,
  },
  {
    id: 4,
    year: "2028",
    caption: "And now — forever begins at Lake Como",
    image:
      "/images/pic1.png",
    tilt: 3,
  },
];

export const rsvpDeadline = "30 June 2028";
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
