import { businessConfig } from "@/config/business";

export default function Services() {
  return (
    <section id="services" className="bg-paper py-20">
      <div className="container-wide">
        <div className="max-w-xl">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-copper">
            Services
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Roofing work, done right the first time.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {businessConfig.services.map((service, i) => (
            <div
              key={service.key}
              className="group relative overflow-hidden rounded-sm border border-slate-800/10 bg-white/60 p-6 transition-shadow hover:shadow-panel"
            >
              <span className="font-display text-sm text-copper/70">
                0{i + 1}
              </span>
              <h3 className="mt-2 font-display text-xl font-semibold text-slate-900">
                {service.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
