import SaveSpotButton from "@/components/SaveSpotButton";
import { links } from "@/lib/links";
import { WORKSHOP_ANCHOR, type Workshop } from "@/lib/workshop";

export default function NextWorkshopSection({ workshop }: { workshop: Workshop }) {
  const details: { label: string; value: string; sub?: string; href?: string }[] = [
    { label: "When", value: workshop.date, sub: workshop.time },
    {
      label: "Where",
      value: workshop.venue,
      sub: `${workshop.street}, ${workshop.city}`,
      href: workshop.mapUrl,
    },
    { label: "Price", value: `$${workshop.price} per person` },
    { label: "Wear", value: workshop.wear },
  ];

  return (
    <section
      id={WORKSHOP_ANCHOR}
      className="relative bg-bg-primary py-14 sm:py-20 lg:py-28 scroll-mt-20 noise-bg"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12 grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-10 lg:gap-16 items-center">
        <img
          src={workshop.poster}
          alt={`${workshop.name} flyer: ${workshop.date}, ${workshop.time}, ${workshop.venue}, Miami`}
          width={1000}
          height={1250}
          className="animate-on-scroll w-full max-w-md mx-auto lg:max-w-none h-auto rounded-lg border border-white/10 shadow-2xl"
        />

        <div>
          <p className="animate-on-scroll text-accent-blue-light text-sm uppercase tracking-[4px] font-bold mb-4 font-body">
            Next Workshop
          </p>
          <h2 className="animate-on-scroll font-heading text-4xl lg:text-5xl font-bold uppercase text-white mb-4 leading-tight">
            Street <span className="text-accent-red">Defensive Tactics</span>
          </h2>
          <p className="animate-on-scroll text-text-secondary text-lg font-body mb-8">
            Two hours, hands-on, in a real parking lot, at night. It&apos;s
            dark, there are cars on both sides, and the headlights are in your
            eyes. Open to everybody, no experience needed.
          </p>

          <dl className="animate-on-scroll border-t border-white/10 mb-8">
            {details.map((d) => (
              <div
                key={d.label}
                className="grid grid-cols-[72px_minmax(0,1fr)] sm:grid-cols-[96px_minmax(0,1fr)] gap-4 py-4 border-b border-white/10 font-body"
              >
                <dt className="text-accent-blue-light text-xs uppercase tracking-[2px] font-bold pt-1">
                  {d.label}
                </dt>
                <dd className="text-white font-bold">
                  {d.href ? (
                    <a
                      href={d.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-accent-blue/60 underline-offset-4 hover:text-accent-blue-light transition-colors"
                    >
                      {d.value}
                    </a>
                  ) : (
                    d.value
                  )}
                  {d.sub && (
                    <span className="block text-text-secondary text-sm font-normal mt-0.5">
                      {d.sub}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <h3 className="animate-on-scroll font-heading text-xl font-bold uppercase text-white mb-4">
            What we cover
          </h3>
          <ul className="animate-on-scroll grid sm:grid-cols-2 gap-x-8 gap-y-4 mb-10">
            {workshop.covers.map((c) => (
              <li key={c.title} className="font-body">
                <span className="block text-white font-bold">{c.title}</span>
                <span className="text-text-secondary text-sm leading-relaxed">{c.body}</span>
              </li>
            ))}
          </ul>

          <div className="animate-on-scroll flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <SaveSpotButton workshop={workshop} />
            <p className="text-text-secondary text-sm font-body">
              Or DM the word STREET to{" "}
              <a
                href={links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-blue-light hover:text-white transition-colors"
              >
                @FranckTheSolution
              </a>
            </p>
          </div>

          <div className="animate-on-scroll flex items-center gap-4 mt-10">
            <img
              src={workshop.partner.logo}
              alt={`${workshop.partner.name} logo`}
              width={480}
              height={480}
              className="w-16 h-16"
            />
            <p className="text-text-secondary text-sm font-body">
              In collaboration with{" "}
              <span className="text-white font-bold">{workshop.partner.name}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
