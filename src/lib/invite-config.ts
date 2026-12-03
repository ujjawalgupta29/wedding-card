// All wedding details live here. Items marked TODO are still missing or unclear.
export type Fn = {
  key: string;
  name: string;
  tagline?: string;
  date: string;
  time: string;
  venue: string;
  // Dress code: each entry is shown as its colour swatches followed by its words, e.g. ● Gents in black.
  dress?: { text: string; colours: string[] }[];
};

export const invite = {
  groom: "Ujjawal",
  bride: "Srishti",
  monogram: "US",
  // Scroll logo. Options in /public/art/monogram: us-1 (lilies, ring, with &), us-2 (script, watercolour),
  // us-3 (temple arch), us-4 (script, vine wreath), us-5 (pink blossoms, ring — no &), us-6 (minimal, rings).
  monogramLogo: "/art/monogram/us-5.webp",
  dateLabel: "16th Feb 2027, Tuesday",
  venueShort: "Wild Rose Resort, Pushkar",
  venueName: "Wild Rose Resort",
  venueAddress: "Pushkar, Rajasthan",
  mapsQuery: "Wild Rose Resort, Pushkar",
  mapsUrl: "https://maps.app.goo.gl/7zN4gCpFd7f784Bj6",
  resortPhoto: "/photos/resort.jpg",
  withBestCompliments: "The Gupta Family",
  complimentsFrom: ["Surender Gupta", "Late Narender Gupta"] as string[],
  whatsappNumber: "919079845518",
  // Covers every function: Mehndi (15 Feb, 11:15 AM) through Mangal Phere (ends after midnight on 16 Feb).
  calendar: { title: "Ujjawal & Srishti's Wedding", start: "20270215T111500", end: "20270217T010000" },
  shlokaTitle: "ॐ श्री गणेशाय नमः",
  shloka: ["वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।", "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥"],
  grandparents: [] as string[], // TODO: optional, card is hidden while empty
  families: {
    groom: "Ujjawal",
    groomParents: "S/o Mrs. Suman & Dr. Arun Gupta",
    bride: "Srishti",
    brideParents: "D/o Mrs. Mamta & Mr. Punit Goyal",
    dateLine: "on Tuesday, 16th Feb 2027",
  },
  functions: [
    { key: "mehndi", name: "Mehndi Ceremony", tagline: "Inked in Love", date: "Monday, 15th Feb 2027", time: "11:15 AM", venue: "Wild Rose Resort, Pushkar", dress: [{ text: "Shades of Green", colours: ["#3f6b3a", "#7fa35b", "#b9cf8e"] }] },
    { key: "sangeet", name: "Sangeet", tagline: "Beats and Blings", date: "Monday, 15th Feb 2027", time: "7:15 PM", venue: "Wild Rose Resort, Pushkar" },
    { key: "haldi", name: "Haldi", tagline: "Turmeric and Thumkas", date: "Tuesday, 16th Feb 2027", time: "11:15 AM", venue: "Wild Rose Resort, Pushkar", dress: [{ text: "Men in Powder Blue", colours: ["#b0c9e6"] }, { text: "Women in Pink", colours: ["#f2b6c6"] }] },
    { key: "baraat", name: "Baraat", tagline: "The Grand Welcome", date: "Tuesday, 16th Feb 2027", time: "8:15 PM", venue: "Wild Rose Resort, Pushkar" },
    { key: "dinner", name: "Wedding Dinner", tagline: "A Feast of Love", date: "Tuesday, 16th Feb 2027", time: "8:30 PM onwards", venue: "Wild Rose Resort, Pushkar" },
    { key: "phere", name: "Mangal Phere", tagline: "Eternal Vows", date: "Tuesday, 16th Feb 2027", time: "11:15 PM", venue: "Wild Rose Resort, Pushkar" },
  ] as Fn[],
  rsvp: [{ name: "Dr. Arun Gupta", address: "#22B, Sec - 6, Hanumangarh Junction, Rajasthan", phone: "+91 94142 46833" }] as { name: string; address?: string; phone: string }[],
  // Portrait photos in /public/photos; the section stays hidden while empty.
  preWeddingPhotos: ["/photos/prewed-4.webp", "/photos/prewed-5.webp", "/photos/prewed-2.webp", "/photos/prewed-3.webp"] as string[],
};
