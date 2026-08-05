import { Camera, HeartHandshake, ShieldCheck, Users } from "lucide-react";

const stats = [
  { icon: Camera, value: "100+", label: "CCTV Installations" },
  { icon: Users, value: "80+", label: "Happy Clients" },
  { icon: ShieldCheck, value: "8+", label: "Trusted Brands Supplied" },
  { icon: HeartHandshake, value: "7 Days", label: "A Week Support" },
];

export function StatsBar() {
  return (
    <section className="relative border-b border-border bg-white">
      <div className="container-brand">
        <div className="grid grid-cols-2 gap-y-8 py-10 sm:py-12 lg:grid-cols-4 lg:gap-6">
          {stats.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-2 text-center lg:flex-row lg:items-center lg:gap-4 lg:text-left"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Icon className="size-6" />
              </span>
              <div>
                <p className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
                  {value}
                </p>
                <p className="text-xs text-muted-foreground sm:text-sm">
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
