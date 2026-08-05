import {
  Camera,
  ClipboardCheck,
  HardDrive,
  KeyRound,
  Smartphone,
  Wrench,
} from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const services = [
  {
    icon: Camera,
    title: "CCTV & CC Camera Sales",
    description:
      "Wide range of analog and IP cameras — bullet, dome, and PTZ — for homes, shops, offices, and industrial sites, from trusted brands.",
  },
  {
    icon: Wrench,
    title: "Professional Installation",
    description:
      "Free site survey followed by clean, code-compliant cabling and mounting from our experienced technicians across Mahottari.",
  },
  {
    icon: HardDrive,
    title: "DVR / NVR & Storage",
    description:
      "Reliable recording setups with the right storage capacity so your footage is always there when you need it most.",
  },
  {
    icon: Smartphone,
    title: "Mobile & Remote Viewing",
    description:
      "Configured mobile app access so you can check in on your property live from anywhere, anytime, on your phone.",
  },
  {
    icon: ClipboardCheck,
    title: "Maintenance & AMC",
    description:
      "Scheduled check-ups, lens cleaning, and Annual Maintenance Contracts to keep every camera recording sharp, day and night.",
  },
  {
    icon: KeyRound,
    title: "Access Control & Alarms",
    description:
      "Door access systems, video doorbells, and alarm add-ons that pair with your CCTV setup for complete security coverage.",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-background py-20 sm:py-28">
      <div className="container-brand">
        <SectionHeading
          eyebrow="What We Offer"
          title="Security Solutions Built Around Your Property"
          description="From a single shop-front camera to full multi-camera business setups, we handle every step — supply, installation, and long-term support."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, description }) => (
            <Card
              key={title}
              className="group border-border/80 transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-900/5"
            >
              <CardHeader>
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="size-6" />
                </span>
                <CardTitle className="mt-4 font-heading text-lg">
                  {title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  {description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
