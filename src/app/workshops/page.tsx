import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import ProblemSection from "@/components/ProblemSection";
import RedDivider from "@/components/RedDivider";
import AboutSection from "@/components/AboutSection";
import WorkshopSection from "@/components/WorkshopSection";
import AudienceSection from "@/components/AudienceSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BootCampSection from "@/components/BootCampSection";
import FAQSection from "@/components/FAQSection";
import StayTunedSection from "@/components/StayTunedSection";
import NextWorkshopSection from "@/components/NextWorkshopSection";
import WhereWeTrain from "@/components/training/WhereWeTrain";
import OnlineTrainingSection from "@/components/OnlineTrainingSection";
import Footer from "@/components/Footer";
import ScrollAnimator from "@/components/ScrollAnimator";
import { jsonLdProps, workshopSchema } from "@/lib/schema";
import { getNextWorkshop } from "@/lib/workshop";

// The page checks the workshop date, so refresh it hourly.
export const revalidate = 3600;

export function generateMetadata(): Metadata {
  const workshop = getNextWorkshop();
  return {
    title: "Everyone Is a Protector - Self-Defense Workshop | FrancktheSolution",
    description: workshop
      ? `${workshop.name}: a hands-on night workshop in Miami with Franck Pala. ${workshop.date}, ${workshop.time}. $${workshop.price} per person, open to everybody.`
      : "A hands-on self-defense workshop in Miami built on 25+ years of real-world executive protection. No workshop currently scheduled - stay tuned for the next date.",
    alternates: { canonical: "/workshops" },
  };
}

export default function WorkshopsPage() {
  const workshop = getNextWorkshop();

  return (
    <>
      {workshop && <script {...jsonLdProps(workshopSchema(workshop))} />}
      <ScrollAnimator />
      <Navbar />
      <main>
        <Hero workshop={workshop} />
        <TrustBar />
        <RedDivider />
        {workshop && (
          <>
            <NextWorkshopSection workshop={workshop} />
            <RedDivider />
          </>
        )}
        <WorkshopSection />
        <RedDivider />
        <GallerySection />
        <RedDivider />
        <AboutSection />
        <RedDivider />
        <AudienceSection />
        <RedDivider />
        <TestimonialsSection />
        <RedDivider />
        <ProblemSection />
        <RedDivider />
        <FAQSection
          nextWorkshopAnswer={
            workshop
              ? `${workshop.name} is ${workshop.date}, ${workshop.time}, at the ${workshop.venue}, ${workshop.street}, ${workshop.city}. It's $${workshop.price} per person and open to everybody. Wear pants with belt loops, a belt, and closed-toe shoes.`
              : "There is no workshop currently scheduled. New dates are announced right here on this page first - stay tuned for the next Everyone Is a Protector workshop."
          }
        />
        <RedDivider />
        {!workshop && <StayTunedSection />}
        <WhereWeTrain defaultRequest="Bring a workshop to my city" />
        <BootCampSection />
        <OnlineTrainingSection />
      </main>
      <Footer />
    </>
  );
}
