import type { ReactNode } from "react";
import { links } from "@/lib/links";
import { skool } from "@/lib/skool";

// Promos for Franck's Skool community: free to join, with a paid VIP tier
// (shown as "Premium" at Skool checkout). Both link to the Skool about page,
// where the visitor joins free or picks VIP. Prices and perks: src/lib/skool.ts.

const ctaPrimary =
  "inline-flex items-center justify-center w-full sm:w-auto whitespace-nowrap px-9 py-4 bg-accent-blue text-white text-sm sm:text-base font-bold uppercase tracking-[2px] rounded hover:bg-accent-blue-dark hover:shadow-[0_0_24px_rgba(46,114,184,0.5)] hover:scale-[1.03] transition-all duration-300 min-h-[52px]";

const ctaOutline =
  "inline-flex items-center justify-center text-center w-full sm:w-auto px-6 sm:px-9 py-4 border border-accent-blue-light/50 text-accent-blue-light text-sm sm:text-base font-bold uppercase tracking-[2px] rounded hover:bg-accent-blue hover:text-white hover:border-accent-blue transition-all duration-300 min-h-[52px]";

// VIP: the "train with Franck every week" option. Sits next to the $140
// 1-on-1 Zoom session (ZoomSessionOffer).
export function SkoolVipOffer({
  id,
  eyebrow = "VIP on Skool",
  title = (
    <>
      Train With Franck <span className="text-accent-red">Every Week</span>
    </>
  ),
  body = `Live training with Franck ${skool.vip.liveCall}, personal feedback on your drills, and every course in his community.`,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  body?: string;
  className?: string;
}) {
  return (
    <div
      id={id}
      className={`scroll-mt-28 flex flex-col rounded-2xl border border-accent-blue/30 bg-bg-steel-card/60 p-6 sm:p-9 shadow-[0_0_50px_rgba(46,114,184,0.08)] ${className}`}
    >
      <p className="text-accent-blue-light text-xs sm:text-sm uppercase tracking-[4px] font-bold mb-3 font-body">
        {eyebrow}
      </p>
      <h2 className="font-heading text-3xl lg:text-4xl font-bold uppercase text-white leading-tight mb-4">
        {title}
      </h2>
      <p className="text-text-secondary text-base leading-relaxed font-body mb-6 max-w-2xl">
        {body}
      </p>
      <ul className="space-y-2.5 mb-7">
        {skool.vip.perks.map((perk) => (
          <li key={perk} className="flex items-start gap-3">
            <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded bg-accent-blue/15 border border-accent-blue/40 flex items-center justify-center text-accent-blue-light text-[10px]">
              ▸
            </span>
            <span className="text-text-secondary text-sm font-body leading-relaxed">
              {perk}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-5 sm:gap-x-7">
        <div className="flex items-end gap-3">
          <p className="font-heading text-5xl font-bold text-white leading-none">
            {skool.vip.price}
          </p>
          <p className="text-text-muted text-xs uppercase tracking-[1.5px] font-body pb-1 whitespace-nowrap">
            a {skool.vip.period}
            <br />
            or {skool.vip.yearly} a year
          </p>
        </div>
        <a
          href={links.skool}
          target="_blank"
          rel="noopener noreferrer"
          className={ctaPrimary}
        >
          Join VIP on Skool &rarr;
        </a>
      </div>
      <p className="text-text-muted text-xs font-body mt-5 leading-relaxed">
        {skool.vip.foundingNote} At Skool checkout, VIP shows as Premium.
      </p>
    </div>
  );
}

// The free tier: the low-commitment way in.
export function FreeCommunityCta({
  eyebrow = "Free to Join",
  title = (
    <>
      Join the <span className="text-accent-red">Free Community</span>
    </>
  ),
  body = "Start free in Franck's Defensive Tactics community on Skool. Free members get:",
}: {
  eyebrow?: string;
  title?: ReactNode;
  body?: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-bg-card/80 p-6 sm:p-9 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-12">
      <div className="flex-1">
        <p className="text-accent-blue-light text-xs sm:text-sm uppercase tracking-[4px] font-bold mb-3 font-body">
          {eyebrow}
        </p>
        <h2 className="font-heading text-2xl lg:text-3xl font-bold uppercase text-white leading-tight mb-3">
          {title}
        </h2>
        <p className="text-text-secondary text-base leading-relaxed font-body mb-3">
          {body}
        </p>
        <ul className="flex flex-wrap gap-2">
          {skool.free.map((item) => (
            <li
              key={item}
              className="px-3 py-1.5 rounded-full border border-accent-blue/30 bg-accent-blue/10 text-text-secondary text-xs font-body"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-3 lg:items-end">
        <a
          href={links.skool}
          target="_blank"
          rel="noopener noreferrer"
          className={ctaOutline}
        >
          Join the Free Community &rarr;
        </a>
        <p className="text-text-muted text-xs font-body">
          Free to join. Upgrade to VIP anytime inside Skool.
        </p>
      </div>
    </div>
  );
}
