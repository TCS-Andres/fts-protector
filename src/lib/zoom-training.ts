// 1-on-1 Zoom training with Franck, booked and paid on Calendly.
//
// The booking calendar is Franck's Calendly event "1-on-1 Zoom Training with
// Franck". Calendly takes the payment through Stripe as part of booking, so
// a time slot can't be reserved without paying. The price and length shown on
// the site are copied from that event: if either changes in Calendly, update
// them here too (and in src/lib/franck-ai/knowledge.ts).
export const zoomTraining = {
  price: "$180",
  duration: "60 min",
  durationLong: "60 minutes",
  calendlyUrl: "https://calendly.com/franckthesolution-info/zoom-training",
} as const;
