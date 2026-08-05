import { ShieldCheck } from "lucide-react";

import { brandPartners } from "@/lib/site-config";

export function LogoMarquee() {
  const track = [...brandPartners, ...brandPartners];

  return (
    <section className="border-b border-border bg-secondary/40 py-14 sm:py-16">
      <div className="container-brand">
        <p className="text-center text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Authorized Dealer &amp; Installer For Leading Security Brands
        </p>
      </div>

      <div className="relative mt-9 overflow-hidden fade-edges-x">
        <div className="flex w-max animate-marquee gap-4">
          {track.map((brand, i) => (
            <div
              key={`${brand}-${i}`}
              className="flex shrink-0 items-center gap-2.5 rounded-xl border border-border bg-white px-6 py-4 shadow-sm"
            >
              <ShieldCheck className="size-5 text-brand-500" />
              <span className="font-heading text-lg font-bold tracking-tight text-ink-900">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
