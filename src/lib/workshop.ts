// The next in-person workshop. This is the only place to edit: the workshops
// page, the home page, and the Franck AI chat all read it. Once `startsAt`
// passes, all of them go back to "no workshop scheduled" on their own.
export const workshop = {
  name: "Street Defensive Tactics",
  startsAt: "2027-01-28T22:00:00-05:00",
  endsAt: "2027-01-29T00:00:00-05:00",
  date: "Thursday, January 28, 2027",
  dateShort: "Thu, Jan 28",
  time: "10 PM to midnight",
  venue: "KO Zone parking lot",
  street: "301 NW 54th Street",
  city: "Miami, FL 33127",
  mapUrl: "https://maps.app.goo.gl/H6nH8Lnvpn6tE1M66",
  price: 149,
  wear: "Pants with belt loops, a belt, and closed-toe shoes",
  covers: [
    { title: "Awareness", body: "Read the place, the people, and your own fear." },
    { title: "Footwork", body: "Make space and get out without using force." },
    { title: "Use of force", body: "What the law calls self-defense, and when you can use it." },
    { title: "Basic medic", body: "What to do first if someone gets hurt." },
  ],
  poster: "/images/workshops/street-defensive-tactics-jan-28.webp",
  partner: { name: "DEFCON Blade", logo: "/images/workshops/defcon-blade.webp" },
  // Stripe payment link for this workshop ($149, 1 to 10 tickets). If it is
  // empty, "Save My Spot" opens a short form that emails Franck's team instead.
  // The ManyChat "Street Workshop" flow sends people to this same link.
  signupUrl: "https://buy.stripe.com/bJe5kF4wp48le1i2XW57W05",
};

/** The section on /workshops with the details and sign-up. */
export const WORKSHOP_ANCHOR = "next-workshop";

export type Workshop = typeof workshop;

/** The next workshop, or null once it has started. */
export function getNextWorkshop(now: number = Date.now()): Workshop | null {
  return now < Date.parse(workshop.startsAt) ? workshop : null;
}
