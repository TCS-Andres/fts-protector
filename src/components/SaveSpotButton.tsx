import LeadModalButton from "@/components/LeadModalButton";
import type { Workshop } from "@/lib/workshop";

const btn =
  "inline-flex items-center justify-center w-full sm:w-auto shrink-0 whitespace-nowrap px-8 py-4 bg-accent-red text-white text-sm sm:text-base font-bold uppercase tracking-[2px] rounded hover:bg-accent-red-dark hover:shadow-[0_0_30px_rgba(196,30,30,0.5)] hover:scale-[1.03] transition-all duration-300 min-h-[52px] cursor-pointer";

/**
 * Goes to the payment page when the workshop has one. Until then it opens the
 * site's contact form, so the team can reply with how to pay.
 */
export default function SaveSpotButton({ workshop }: { workshop: Workshop }) {
  if (workshop.signupUrl) {
    return (
      <a href={workshop.signupUrl} target="_blank" rel="noopener noreferrer" className={btn}>
        Save My Spot
      </a>
    );
  }

  return (
    <LeadModalButton
      label="Save My Spot"
      className={btn}
      eyebrow={`${workshop.name}, ${workshop.dateShort}`}
      title="Save Your Spot"
      titleAccent="Spot"
      intro={
        <p>
          Leave your details and Franck&apos;s team will get back to you with
          how to pay. It&apos;s ${workshop.price} per person.
        </p>
      }
      form={{
        subject: `Workshop spot request: ${workshop.name}, ${workshop.dateShort}`,
        serviceLabel: "How many spots?",
        servicePlaceholder: "Select one",
        serviceOptions: ["1 spot", "2 spots", "3 spots", "4 or more spots"],
        messageRequired: false,
        messagePlaceholder: "Anything Franck should know? Injuries, questions, who you're bringing.",
        submitLabel: "Request My Spot",
        successTitle: "Request Sent",
        successMessage:
          "Thanks - Franck's team has your details and will get back to you with how to pay. Your spot is confirmed once you've paid.",
      }}
    />
  );
}
