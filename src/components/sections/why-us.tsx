import Link from "next/link";
import { ArrowRight, ClipboardList, LifeBuoy, PhoneCall, Wrench } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";

const steps = [
  {
    icon: PhoneCall,
    step: "01",
    title: "Free Consultation",
    description:
      "Call, message, or visit our store. We listen to your property and security needs first.",
  },
  {
    icon: ClipboardList,
    step: "02",
    title: "Site Survey & Quote",
    description:
      "We assess your space in person and provide a clear, itemized quote — no surprises.",
  },
  {
    icon: Wrench,
    step: "03",
    title: "Professional Installation",
    description:
      "Clean cabling, careful mounting, and correct configuration by our trained technicians.",
  },
  {
    icon: LifeBuoy,
    step: "04",
    title: "Ongoing Support",
    description:
      "Mobile app setup, a quick walkthrough, and maintenance whenever your system needs it.",
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="bg-background py-20 sm:py-28">
      <div className="container-brand">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="How We Deliver Your Security Setup"
          description="A straightforward process from first call to a fully working system — and support long after that."
        />

        <div className="relative mt-16 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          <div
            className="absolute top-6 right-0 left-0 hidden h-px bg-border lg:block"
            aria-hidden
          />
          {steps.map(({ icon: Icon, step, title, description }) => (
            <div key={step} className="relative flex flex-col items-start">
              <div className="relative z-10 flex size-12 items-center justify-center rounded-full bg-brand-700 text-white shadow-md shadow-brand-900/20">
                <Icon className="size-5.5" />
              </div>
              <span className="mt-4 font-heading text-sm font-semibold text-brand-500">
                Step {step}
              </span>
              <h3 className="mt-1 font-heading text-lg font-semibold text-foreground">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center gap-4 rounded-2xl bg-secondary/60 px-6 py-10 text-center sm:mt-20">
          <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
            Ready to secure your property?
          </h3>
          <p className="max-w-md text-sm text-muted-foreground">
            Talk to us today and get a free, no-obligation site consultation.
          </p>
          <Button
            render={<Link href="#contact" />}
            nativeButton={false}
            size="lg"
            className="mt-2 h-11 bg-brand-700 px-6 text-white hover:bg-brand-800"
          >
            Contact Our Team
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
