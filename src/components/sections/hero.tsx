import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Camera,
  MapPin,
  ShieldCheck,
  Wrench,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const trustPoints = [
  { icon: ShieldCheck, label: "Genuine, Warrantied Products" },
  { icon: Wrench, label: "Expert Installation Team" },
  { icon: BadgeCheck, label: "Free On-Site Consultation" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-ink-950 text-white"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-grid opacity-40"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-32 right-[-10%] size-[32rem] rounded-full bg-brand-600/30 blur-[120px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-[-15%] left-[-10%] size-[26rem] rounded-full bg-brand-400/15 blur-[110px]"
        aria-hidden
      />

      <div className="container-brand relative grid gap-14 py-20 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:py-28">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-brand-200 backdrop-blur">
            <MapPin className="size-3.5" />
            Serving Bardibas, Mahottari &amp; all of Nepal
          </div>

          <h1 className="mt-6 text-balance font-heading text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            Complete CCTV &amp; Security Camera Solutions,{" "}
            <span className="text-brand-300">Installed Right.</span>
          </h1>

          <p className="mt-6 max-w-xl text-balance text-base leading-relaxed text-white/70 sm:text-lg">
            SS Store and Suppliers is Bardibas&rsquo; trusted name for CC
            camera sales, professional installation, and reliable
            maintenance &mdash; protecting homes, shops, and businesses
            across Mahottari with genuine equipment and honest service.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <Button
              render={<Link href="#contact" />}
              nativeButton={false}
              size="lg"
              className="h-12 bg-brand-500 px-6 text-base text-ink-950 hover:bg-brand-400"
            >
              Get a Free Consultation
              <ArrowRight className="size-4" />
            </Button>
            <Button
              render={<Link href="#services" />}
              nativeButton={false}
              size="lg"
              variant="outline"
              className="h-12 border-white/20 bg-transparent px-6 text-base text-white hover:bg-white/10 hover:text-white"
            >
              Explore Our Services
            </Button>
          </div>

          <div className="mt-11 flex flex-wrap gap-x-8 gap-y-4">
            {trustPoints.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <Icon className="size-4.5 text-brand-300" />
                <span className="text-sm text-white/75">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-black/40 backdrop-blur">
        <div className="flex items-center justify-between px-1 pb-3">
          <span className="flex items-center gap-2 text-xs font-medium text-white/60">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500/70" />
              <span className="relative inline-flex size-2 rounded-full bg-red-500" />
            </span>
            LIVE SURVEILLANCE
          </span>
          <span className="text-xs text-white/40">4 / 4 Cameras Online</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="relative aspect-video overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-slate-800 via-slate-900 to-ink-950"
            >
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.06) 3px, rgba(255,255,255,0.06) 4px)",
                }}
              />
              <Camera className="absolute inset-0 m-auto size-7 text-white/25" />
              <span className="absolute left-2 top-2 rounded bg-black/40 px-1.5 py-0.5 text-[10px] font-medium text-white/70">
                CAM 0{i}
              </span>
              <span className="absolute right-2 top-2 flex items-center gap-1 rounded bg-black/40 px-1.5 py-0.5 text-[10px] font-medium text-red-400">
                <span className="size-1.5 rounded-full bg-red-500" /> REC
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-xl border border-white/10 bg-ink-900/90 p-3.5 pr-5 shadow-xl backdrop-blur sm:-left-8">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-brand-300">
          <ShieldCheck className="size-5" />
        </span>
        <div>
          <p className="text-sm font-semibold text-white">
            Round-the-Clock
          </p>
          <p className="text-xs text-white/60">Protection &amp; Support</p>
        </div>
      </div>

      <div className="absolute -top-5 -right-3 rounded-xl border border-white/10 bg-ink-900/90 px-4 py-3 shadow-xl backdrop-blur sm:-right-6">
        <p className="font-heading text-xl font-bold text-brand-300">
          100<span className="text-brand-400">+</span>
        </p>
        <p className="text-[11px] leading-tight text-white/60">
          Installations
          <br />
          Completed
        </p>
      </div>
    </div>
  );
}
