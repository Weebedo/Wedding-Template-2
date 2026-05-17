// ============================================================
//  weddingConfig.js
//  ▸ THIS IS THE ONLY FILE YOU NEED TO EDIT PER CLIENT
//  ▸ Change the values below — do not rename the keys
// ============================================================

const weddingConfig = {

  // ── Couple ──────────────────────────────────────────────────
  partner1: "Mohamed",
  partner2: "Farida",
  hashtag: "#MohamedAndFarida2026",

  // ── Event Details ───────────────────────────────────────────
  date: "October 24, 2026",
  time: "6:00 PM",
  venueName: "The Crystal Ballroom",
  venueAddress: "88 Nile Corniche, Cairo, Egypt",
  dressCode: "Formal Attire",

  // ── Google Maps ─────────────────────────────────────────────
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3453.6!2d31.2357!3d30.0444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDAyJzM5LjkiTiAzMcKwMTQnMDguNSJF!5e0!3m2!1sen!2seg!4v1234567890",

  // ── RSVP Form Backend ───────────────────────────────────────
  rsvpBackend: "formspree",
  formspreeId: "xpznabcd",
  rsvpEmailRecipient: "couple@email.com",

  // ── Theme — Dark Luxe ───────────────────────────────────────
  palette: {
    primary:    "#d4af6a",   // warm champagne gold
    secondary:  "#1a1825",   // deep indigo-black (card/section bg)
    accent:     "#9a7c4a",   // muted bronze
    dark:       "#f0ece4",   // warm white — used for text on dark bg
    light:      "#0f0e17",   // near-black — page background
  },
  fonts: {
    display: "Playfair Display",
    body:    "Montserrat",
  },
  petalColor: "#d4af6a",   // gold sparkles instead of pink petals

  // ── Hero ────────────────────────────────────────────────────
  heroImage: "https://picsum.photos/seed/wedding-dark/1600/900",
  heroTagline: "A night to remember forever",

  // ── Our Story Timeline ──────────────────────────────────────
  story: [
    {
      date: "April 2018",
      title: "Where It All Began",
      description: "Two people, one city, and a moment neither of them planned. They talked until sunrise and knew something had shifted.",
      image: "https://picsum.photos/seed/dark-story1/600/700",
    },
    {
      date: "January 2021",
      title: "Building Something Real",
      description: "Through every challenge and every joy, they chose each other. Again and again and again.",
      image: "https://picsum.photos/seed/dark-story2/600/700",
    },
    {
      date: "June 2023",
      title: "The Proposal",
      description: "A rooftop, a ring, and a question he'd been rehearsing for months. She answered in tears.",
      image: "https://picsum.photos/seed/dark-story3/600/700",
    },
    {
      date: "October 2026",
      title: "The Wedding",
      description: "The beginning of the rest of their lives.",
      image: "https://picsum.photos/seed/dark-story4/600/700",
    },
  ],

  // ── Gallery ─────────────────────────────────────────────────
  gallery: [
    "https://picsum.photos/seed/dg1/800/1000",
    "https://picsum.photos/seed/dg2/800/600",
    "https://picsum.photos/seed/dg3/800/800",
    "https://picsum.photos/seed/dg4/800/1100",
    "https://picsum.photos/seed/dg5/800/600",
    "https://picsum.photos/seed/dg6/800/900",
    "https://picsum.photos/seed/dg7/800/700",
    "https://picsum.photos/seed/dg8/800/800",
  ],

  // ── Video ───────────────────────────────────────────────────
  videoType: "local",
  videoSrc: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  videoPoster: "https://picsum.photos/seed/darkposter/1280/720",
  videoTitle: "Our Journey",

  // ── Day Schedule ────────────────────────────────────────────
  schedule: [
    { time: "5:30 PM",  event: "Guest Arrival",      description: "Welcome reception in the foyer" },
    { time: "6:00 PM",  event: "Ceremony",            description: "The Crystal Ballroom main hall" },
    { time: "7:00 PM",  event: "Cocktail Hour",       description: "Champagne & hors d'oeuvres" },
    { time: "8:00 PM",  event: "Wedding Dinner",      description: "Five-course dinner & speeches" },
    { time: "10:00 PM", event: "First Dance & Party", description: "Celebrate until midnight" },
    { time: "12:00 AM", event: "Evening Ends",        description: "Carriages at midnight" },
  ],

  // ── Footer ──────────────────────────────────────────────────
  footerTagline: "Join us for a night we will never forget.",
  instagramHandle: "@mohamed.farida",

};
