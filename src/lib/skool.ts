// Franck's Defensive Tactics community on Skool (skool.com/defensivetactics).
//
// Since 2026-12-02 the group is free to join, with a paid VIP tier on top.
// Skool's tier names are fixed, so VIP shows as "Premium" at Skool checkout.
// Everything below is copied from the live Skool settings: if a price, perk,
// or the live-call time changes in Skool, update it here too (and in
// src/lib/franck-ai/knowledge.ts). The join link itself is links.skool.
export const skool = {
  // What free members get.
  free: [
    "The community feed",
    "A Start Here course",
    "CFM foundations",
    "Street awareness and use of force",
    "A free full lesson: The Fork",
  ],
  vip: {
    price: "$47",
    period: "month",
    yearly: "$470",
    // Founding offer: the first 25 VIP members keep $47 for life, then the
    // price goes up. Raising it is manual in Skool: when the 25 spots are
    // gone, update this note and the price above.
    foundingNote:
      "Founding price: the first 25 VIP members keep $47 a month for life. After that, VIP goes to $67.",
    liveCall: "every Tuesday at 7 pm Eastern",
    // Lessons in The Protector Video Series on Skool (VIP only). These are
    // the same videos the site sells in the video library.
    seriesLessons: 7,
    perks: [
      "Live training with Franck every Tuesday at 7 pm Eastern",
      "2 personal video reviews of your drills every month",
      "All 7 lessons of The Protector Video Series",
      "Every course in the classroom",
      "10% off 1-on-1 training, in-person training, and workshops",
      "Priority booking",
    ],
  },
} as const;
