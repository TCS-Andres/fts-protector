// 1-on-1 Zoom training with Franck, booked and paid on Calendly.
//
// The booking calendar is Franck's Calendly event "1-on-1 Zoom Training with
// Franck". Calendly takes the payment through Stripe as part of booking, so
// a time slot can't be reserved without paying. The price and length shown on
// the site are copied from that event: if either changes in Calendly, update
// them here too (and in src/lib/franck-ai/knowledge.ts).
export const zoomTraining = {
  price: "$140",
  duration: "60 min",
  durationLong: "60 minutes",
  calendlyUrl: "https://calendly.com/franckthesolution-info/zoom-training",
  // Short version of the cancellation policy. The full text lives in the
  // Calendly event (More options > Payment > Payment terms); keep them in sync.
  cancellation:
    "Cancel or reschedule free up to 24 hours before your session, using the link in your confirmation email. Cancellations get a full refund. Late cancellations (within 24 hours) and no-shows are not refunded.",
  // Short checklist for the offer card when it sits next to the VIP offer.
  highlights: [
    "60 minutes, one-on-one with Franck",
    "Real-time correction on your technique",
    "Pick any open time, shown in your time zone",
    "Free to reschedule up to 24 hours before",
  ],
} as const;
