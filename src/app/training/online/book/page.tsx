import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RedDivider from "@/components/RedDivider";
import ScrollAnimator from "@/components/ScrollAnimator";
import CalendlyEmbed from "@/components/CalendlyEmbed";
import { routes } from "@/lib/links";
import { zoomTraining } from "@/lib/zoom-training";

const CONTACT_EMAIL = "info@franckthesolution.com";
const PLAN_MAILTO = `mailto:${CONTACT_EMAIL}?subject=Online%20Training%20Plan`;

export const metadata: Metadata = {
  title: "Book a 1-on-1 Zoom Session With Franck | FrancktheSolution",
  description: `Book a live, one-on-one training session with Franck Pala over Zoom. ${zoomTraining.durationLong}, ${zoomTraining.price}, paid when you book. Pick a time that works for you.`,
  alternates: { canonical: routes.zoomBooking },
};

const included = [
  "A full hour with Franck, live and one-on-one",
  "Real-time correction as you move: footwork, draws from concealment, disengagement, awareness",
  "A session built around your goals, or around the videos you bought",
  "Drills to work on until your next session",
];

const steps = [
  {
    num: "01",
    title: "Pick a Time",
    body: "Choose an open slot on Franck's calendar. Times show in your own time zone.",
  },
  {
    num: "02",
    title: "Pay to Confirm",
    body: `${zoomTraining.price}, paid securely by card when you book. Your time is reserved the moment payment goes through.`,
  },
  {
    num: "03",
    title: "Get Your Zoom Link",
    body: "It arrives by email with your confirmation, along with links to cancel or reschedule.",
  },
  {
    num: "04",
    title: "Free Changes Up to 24 Hours Before",
    body: zoomTraining.cancellation,
  },
];

export default function BookZoomSessionPage() {
  return (
    <>
      <ScrollAnimator />
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative flex items-center overflow-hidden noise-bg">
          <div className="absolute inset-0 bg-bg-primary">
            <img
              src="/images/franck_instructor_portrait.jpg"
              alt=""
              className="absolute inset-0 w-full h-full object-cover object-[center_25%] opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/50" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-36 pb-14 sm:pt-44 sm:pb-16 lg:pt-40 w-full">
            <div className="max-w-3xl">
              <p className="hero-animate hero-animate-1 text-accent-blue-light text-xs sm:text-sm uppercase tracking-[5px] font-bold mb-5 font-body">
                1-on-1 Zoom Training
              </p>
              <h1 className="hero-animate hero-animate-2 font-heading text-[44px] sm:text-6xl lg:text-7xl font-bold uppercase leading-[0.95] text-white mb-6">
                Book Your Session
                <br />
                <span className="text-accent-red">With Franck.</span>
              </h1>
              <p className="hero-animate hero-animate-2 text-text-secondary text-lg sm:text-xl leading-relaxed mb-8 max-w-2xl font-body">
                {zoomTraining.durationLong}, live over Zoom, just you and Franck.
                Pick a time below and pay when you book.
              </p>
              <div className="hero-animate hero-animate-3 flex flex-wrap items-center gap-3">
                <span className="font-heading text-4xl sm:text-5xl font-bold text-white leading-none mr-2">
                  {zoomTraining.price}
                </span>
                {[zoomTraining.duration, "Live on Zoom", "One-on-one"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded border border-accent-blue/40 bg-accent-blue/10 text-accent-blue-light text-[11px] uppercase tracking-[1.5px] font-bold font-body"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <RedDivider />

        {/* Calendar + details */}
        <section
          id="book"
          className="scroll-mt-24 bg-bg-primary py-14 sm:py-20 lg:py-24 relative noise-bg"
        >
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-10 lg:gap-14 items-start">
              <div className="order-2 lg:order-1 space-y-12">
                <div>
                  <p className="text-accent-blue-light text-sm uppercase tracking-[4px] font-bold mb-4 font-body">
                    What You Get
                  </p>
                  <ul className="space-y-4">
                    {included.map((item) => (
                      <li key={item} className="flex items-start gap-3.5">
                        <span className="mt-1 flex-shrink-0 w-6 h-6 rounded-md bg-accent-blue/15 border border-accent-blue/40 flex items-center justify-center text-accent-blue-light text-xs">
                          ▸
                        </span>
                        <span className="text-text-secondary text-base font-body leading-relaxed">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-accent-blue-light text-sm uppercase tracking-[4px] font-bold mb-5 font-body">
                    How Booking Works
                  </p>
                  <div className="space-y-6">
                    {steps.map((s) => (
                      <div key={s.num} className="flex items-start gap-5">
                        <span className="font-heading text-3xl font-bold text-accent-blue-light/60">
                          {s.num}
                        </span>
                        <div>
                          <h2 className="font-heading text-lg font-bold uppercase text-white mb-1">
                            {s.title}
                          </h2>
                          <p className="text-text-secondary text-sm leading-relaxed font-body">
                            {s.body}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-bg-card border-l-2 border-accent-blue p-6 rounded-lg">
                  <h2 className="font-heading text-lg font-bold uppercase text-white mb-2">
                    Want a Weekly Plan?
                  </h2>
                  <p className="text-text-secondary text-sm leading-relaxed font-body">
                    For ongoing coaching or a small-group session, email{" "}
                    <a href={PLAN_MAILTO} className="text-accent-blue-light hover:underline">
                      {CONTACT_EMAIL}
                    </a>{" "}
                    with your goals and time zone.{" "}
                    <a href={routes.trainingOnline} className="text-accent-blue-light hover:underline">
                      More about online training
                    </a>
                    .
                  </p>
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <CalendlyEmbed url={zoomTraining.calendlyUrl} />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
