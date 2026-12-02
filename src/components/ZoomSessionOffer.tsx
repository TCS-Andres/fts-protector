import type { ReactNode } from "react";
import { routes } from "@/lib/links";
import { zoomTraining } from "@/lib/zoom-training";

// Promo for the paid 1-on-1 Zoom session. Links to the booking page, where the
// visitor picks a time and pays on Franck's Calendly.
export default function ZoomSessionOffer({
  eyebrow = "Live 1-on-1 Coaching",
  title = (
    <>
      Want Franck to <span className="text-accent-red">Watch You Train?</span>
    </>
  ),
  body = "The videos show you the technique. A live Zoom session puts Franck's eyes on yours: he watches you drill it, corrects you in real time, and answers your questions.",
  points,
  className = "",
}: {
  eyebrow?: string;
  title?: ReactNode;
  body?: string;
  // Optional checklist under the body, e.g. when shown next to the VIP offer.
  points?: readonly string[];
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col rounded-2xl border border-accent-blue/30 bg-bg-steel-card/60 p-6 sm:p-9 shadow-[0_0_50px_rgba(46,114,184,0.08)] ${className}`}
    >
      <p className="text-accent-blue-light text-xs sm:text-sm uppercase tracking-[4px] font-bold mb-3 font-body">
        {eyebrow}
      </p>
      <h2 className="font-heading text-3xl lg:text-4xl font-bold uppercase text-white leading-tight mb-4">
        {title}
      </h2>
      <p className="text-text-secondary text-base leading-relaxed font-body mb-7 max-w-2xl">
        {body}
      </p>
      {points?.length ? (
        <ul className="space-y-2.5 -mt-1 mb-7">
          {points.map((point) => (
            <li key={point} className="flex items-start gap-3">
              <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded bg-accent-blue/15 border border-accent-blue/40 flex items-center justify-center text-accent-blue-light text-[10px]">
                ▸
              </span>
              <span className="text-text-secondary text-sm font-body leading-relaxed">
                {point}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="mt-auto flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-5 sm:gap-x-7">
        <div className="flex items-end gap-3">
          <p className="font-heading text-5xl font-bold text-white leading-none">
            {zoomTraining.price}
          </p>
          <p className="text-text-muted text-xs uppercase tracking-[1.5px] font-body pb-1 whitespace-nowrap">
            {zoomTraining.duration} on Zoom
          </p>
        </div>
        <a
          href={routes.zoomBooking}
          className="inline-flex items-center justify-center w-full sm:w-auto whitespace-nowrap px-9 py-4 bg-accent-blue text-white text-sm sm:text-base font-bold uppercase tracking-[2px] rounded hover:bg-accent-blue-dark hover:shadow-[0_0_24px_rgba(46,114,184,0.5)] hover:scale-[1.03] transition-all duration-300 min-h-[52px]"
        >
          Book a Zoom Session &rarr;
        </a>
      </div>
      <p className="text-text-muted text-xs font-body mt-5">
        Pick a time on Franck&apos;s calendar and pay when you book. Your Zoom
        link arrives by email.
      </p>
    </div>
  );
}
