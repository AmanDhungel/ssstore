import { HandCoins, MapPinned, ShieldCheck, Users } from "lucide-react";

const highlights = [
  {
    icon: MapPinned,
    title: "Local & Reachable",
    description: "Based right in Bardibas, so help is always close by.",
  },
  {
    icon: ShieldCheck,
    title: "Genuine Equipment",
    description: "Authentic products from trusted global brands, with warranty.",
  },
  {
    icon: Users,
    title: "Skilled Technicians",
    description: "Clean cabling and careful mounting on every installation.",
  },
  {
    icon: HandCoins,
    title: "Fair, Transparent Pricing",
    description: "Clear quotes with no hidden costs, before work begins.",
  },
];

export function About() {
  return (
    <section id="about" className="bg-secondary/40 py-20 sm:py-28">
      <div className="container-brand grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
            About Us
          </span>
          <h2 className="mt-4 text-balance font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Your Local Security Partner in Bardibas
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            SS Store and Suppliers was built to bring dependable CCTV and
            surveillance technology to homes, shops, and businesses across
            Bardibas and the wider Mahottari district. Over the years, we
            have grown into a name locals trust &mdash; combining genuine
            equipment with honest, personal service.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            We know choosing a security system is about peace of mind, not
            just hardware. That&rsquo;s why every project starts with a
            proper site visit and a setup tailored to your property, with
            support that doesn&rsquo;t disappear after the sale.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {highlights.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-border bg-white p-6 shadow-sm"
            >
              <span className="flex size-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                <Icon className="size-5.5" />
              </span>
              <h3 className="mt-4 font-heading text-base font-semibold text-foreground">
                {title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
