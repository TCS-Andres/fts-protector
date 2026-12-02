// Centralized external + key route links so every page stays consistent.
export const links = {
  // Commerce / conversion
  workshopStripe: "https://buy.stripe.com/9B65kF3sl0W96yQ1TS57W04",
  selfDefender: "https://www.theselfdefendertool.com/",
  // Affiliate partner - referral id belongs to Franck
  athlonRub: "https://athlonrub.com/?rfsn=9343615.ec3edc",
  skool:
    "https://www.skool.com/defensivetactics/about?ref=5872d5e010f741d2a991a3878f95b264",
  // Free 15-minute phone call for companies, schools, and organizations (Calendly, no payment)
  introCall: "https://calendly.com/franckthesolution-info/intro-call",

  // Brand / contact
  eprotection: "https://eprotectionvip.com",
  instagram: "https://instagram.com/FranckTheSolution",
  tiktok: "https://www.tiktok.com/@franckthesolution",
  emailFranck: "mailto:franck@eprotectionvip.com",
  emailTactops: "mailto:TACTOPSUSA@gmail.com",
} as const;

// Web3Forms public access key (safe for client-side use).
// Submissions are routed to the recipient configured in the Web3Forms dashboard.
export const WEB3FORMS_ACCESS_KEY = "928919bd-0630-41dd-8405-06a306002ada";
export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

// Canonical public origin (the apex domain redirects here).
export const SITE_URL = "https://www.franckthesolution.com";

// Internal routes
export const routes = {
  home: "/",
  services: "/services",
  workshops: "/workshops",
  training: "/training",
  trainingOnline: "/training/online",
  // Paid 1-on-1 Zoom session, booked on an embedded Calendly calendar
  zoomBooking: "/training/online/book",
  trainingPrivate: "/training/private",
  trainingGroup: "/training/group",
  trainingEps: "/training/eps",
  // On-demand video library: sales page, and the buyer-only watch pages
  videoLibrary: "/training/video-library",
  myVideos: "/my-videos",
  accountLogin: "/account/login",
  accountLogout: "/account/logout",
  // 1-month Executive Protection Agent Operator program (section on the EPS page)
  epImmersion: "/training/eps#ep-immersion",
  femaleEps: "/female-executive-protection",
  hireUs: "/hire-us",
  investigations: "/investigations",
  selfDefender: "/self-defender",
  shop: "/shop",
  ftsFork: "/shop/fts-fork",
  // Shopify product page for the CFM manual
  cfmBook: "/shop/products/cfm-circular-footwork-mechanics-manual-by-franck-pala",
  vlog: "/vlog",
  about: "/about",
  contact: "/contact",
} as const;
