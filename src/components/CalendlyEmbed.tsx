"use client";

import { useCallback, useEffect, useRef } from "react";
import Script from "next/script";

type CalendlyWidget = {
  initInlineWidget(options: {
    url: string;
    parentElement: HTMLElement;
    resize?: boolean;
  }): void;
};

declare global {
  interface Window {
    Calendly?: CalendlyWidget;
  }
}

// While it loads, Calendly reports its page as 26px and then 2px tall. Every
// real booking step is several hundred pixels, so anything under this is
// ignored.
const MIN_STEP_HEIGHT = 200;

// Calendly's booking calendar, embedded inline and themed to the site. The
// visitor picks a time, pays, and gets the confirmation without leaving the
// page. The widget grows to fit each step (calendar, form, payment).
export default function CalendlyEmbed({
  url,
  fallbackLabel = "Open the booking calendar",
}: {
  url: string;
  fallbackLabel?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const embedUrl = `${url}?${new URLSearchParams({
    hide_gdpr_banner: "1",
    background_color: "141c28",
    text_color: "ffffff",
    primary_color: "2e72b8",
    utm_source: "website",
    utm_medium: "booking_page",
  })}`;

  // Runs when the script first loads and again on every later mount, so the
  // calendar also appears after client-side navigation. The data flag stops a
  // second calendar being added to the same box.
  const init = useCallback(() => {
    const el = ref.current;
    if (!el || !window.Calendly || el.dataset.calendlyReady) return;
    el.dataset.calendlyReady = "1";
    window.Calendly.initInlineWidget({ url: embedUrl, parentElement: el, resize: true });
  }, [embedUrl]);

  // Keeps the box steady while the calendar loads. Calendly's script would
  // collapse it to the loading heights, then grow it back, and scroll the
  // visitor to the top of the box each time. So until the first real height
  // arrives, this handles the resize messages instead (capture runs before
  // Calendly's own listener). After that, Calendly resizes each step itself.
  useEffect(() => {
    let loaded = false;
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com") return;
      if (e.data?.event !== "calendly.page_height") return;
      const height = parseFloat(e.data.payload?.height);
      if (Number.isNaN(height) || (loaded && height >= MIN_STEP_HEIGHT)) return;
      e.stopImmediatePropagation();
      if (height >= MIN_STEP_HEIGHT && ref.current) {
        loaded = true;
        ref.current.style.height = `${height}px`;
      }
    };
    window.addEventListener("message", onMessage, true);
    return () => window.removeEventListener("message", onMessage, true);
  }, []);

  useEffect(() => {
    init();
  }, [init]);

  return (
    <div>
      {/* Fixed starting height: Calendly's iframe is 100% tall, so the box
          needs a real height until the widget resizes it to fit each step.
          These match the calendar step (five-week month) on phones and up.
          relative + isolate keep Calendly's loading spinner centered and
          visible inside the box. */}
      <div
        ref={ref}
        className="relative isolate w-full h-[1069px] md:h-[1037px] rounded-xl overflow-hidden bg-bg-steel-card border border-white/10"
      />
      <p className="text-text-muted text-xs font-body text-center mt-4">
        Calendar not showing?{" "}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent-blue-light hover:underline"
        >
          {fallbackLabel} &rarr;
        </a>
      </p>
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="afterInteractive"
        onReady={init}
      />
    </div>
  );
}
