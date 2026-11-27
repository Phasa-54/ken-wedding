// ============================================================
// Wedding Data — edit all couple details here
// ============================================================

export const couple = {
  groomName: "Ken",
  brideName: "Uus",
  groomInitial: "K",
  brideInitial: "U",
  monogram: "K & U",
  weddingDate: new Date("2026-12-21T09:00:00"),        // 09.07.28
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
    { name: "Ivory", hex: "#F3EFEA" },
    { name: "Dusty Rose", hex: "#C9A49A" },
    { name: "Sage", hex: "#8A9A6A" },
    { name: "Navy", hex: "#1E2D4E" },
    { name: "Champagne", hex: "#D4AF37" },
  ],
};

export const storyMilestones = [
  {
    id: 1,
    year: "2019",
    caption: "First met at a vineyard in Tuscany",
    image:
      "/images/pic1.png",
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
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=500&fit=crop&auto=format",
    tilt: -2,
  },
  {
    id: 4,
    year: "2028",
    caption: "And now — forever begins at Lake Como",
    image:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&h=500&fit=crop&auto=format",
    tilt: 3,
  },
];

export const rsvpDeadline = "30 June 2028";
export const rsvpContact = "wedding@kenandlarissa.com";

// TypeScript interfaces for RSVP — ready to swap localStorage for Supabase
export interface RsvpEntry {
  id: string;
  guestName: string;
  attending: boolean;
  guestCount: number;
  wishes: string;
  submittedAt: string;
}
