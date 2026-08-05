import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { FacebookIcon } from "@/components/icons";
import { Logo } from "@/components/logo";
import { navLinks, siteConfig } from "@/lib/site-config";

const services = [
  "CCTV & CC Camera Sales",
  "Professional Installation",
  "DVR / NVR & Storage",
  "Mobile & Remote Viewing",
  "Maintenance & AMC",
  "Access Control & Alarms",
];

export function Footer() {
  return (
    <footer className="bg-ink-950 text-white/70">
      <div className="container-brand grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo invert wordmarkClassName="text-base" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
            {siteConfig.description}
          </p>
          <a
            href={siteConfig.contact.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex size-9 items-center justify-center rounded-full bg-white/5 text-white/70 transition-colors hover:bg-brand-600 hover:text-white"
            aria-label="SS Store and Suppliers on Facebook"
          >
            <FacebookIcon className="size-4.5" />
          </a>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold text-white">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/50 transition-colors hover:text-brand-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold text-white">
            Our Services
          </h3>
          <ul className="mt-4 space-y-2.5">
            {services.map((service) => (
              <li key={service} className="text-sm text-white/50">
                {service}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold text-white">
            Get in Touch
          </h3>
          <ul className="mt-4 space-y-3">
            <li>
              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-start gap-2.5 text-sm text-white/50 transition-colors hover:text-brand-300"
              >
                <Phone className="mt-0.5 size-4 shrink-0" />
                {siteConfig.contact.phone}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.contact.emailHref}
                className="flex items-start gap-2.5 text-sm text-white/50 transition-colors hover:text-brand-300"
              >
                <Mail className="mt-0.5 size-4 shrink-0" />
                {siteConfig.contact.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5 text-sm text-white/50">
              <MapPin className="mt-0.5 size-4 shrink-0" />
              {siteConfig.location.full}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-brand flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/40 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} SS Store and Suppliers. All
            rights reserved.
          </p>
          <p>Bardibas, Mahottari, Nepal</p>
        </div>
      </div>
    </footer>
  );
}
