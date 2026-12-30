import Link from "next/link";
import { routes } from "@/lib/links";
import { WORKSHOP_ANCHOR, getNextWorkshop } from "@/lib/workshop";

export default function FeaturedWorkshopCTA() {
  const workshop = getNextWorkshop();

  return (
    <section className="relative py-16 sm:py-20 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-bg-primary">
        <img
          src="/images/hero_workshop_background.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-[center_30%] opacity-30"
        />
        <div className="absolute inset-0 bg-black/75" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-12 text-center animate-on-scroll">
        <p className="text-accent-blue-light text-xs sm:text-sm uppercase tracking-[4px] font-bold mb-4 font-body">
          The Workshop
        </p>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-white mb-5 leading-tight">
          Everyone Is <span className="text-accent-red">a Protector</span>
        </h2>
        <p className="text-text-secondary text-base sm:text-lg mb-6 font-body">
          A hands-on self-defense workshop in Miami. No experience needed -
          real skills, taught by a working executive protection specialist.
        </p>
        {workshop ? (
          <>
            <p className="text-white text-lg sm:text-xl font-bold font-body">
              Next up: {workshop.name}
            </p>
            <p className="text-text-secondary text-sm sm:text-base mt-2 mb-8 font-body">
              {workshop.date}, {workshop.time}. {workshop.venue}, Miami. $
              {workshop.price} per person.
            </p>
            <Link
              href={`${routes.workshops}#${WORKSHOP_ANCHOR}`}
              className="inline-flex items-center justify-center px-8 py-4 bg-accent-red text-white text-sm sm:text-base font-bold uppercase tracking-[2px] rounded hover:bg-accent-red-dark hover:scale-[1.03] transition-all duration-300 min-h-[52px]"
            >
              Save My Spot
            </Link>
          </>
        ) : (
          <>
            <p className="text-white text-lg sm:text-xl font-bold font-body">
              Stay tuned for our next workshop.
            </p>
            <p className="text-text-secondary text-sm sm:text-base mt-2 font-body">
              New dates and details will be announced soon.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
