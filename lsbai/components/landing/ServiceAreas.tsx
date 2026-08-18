import { businessConfig } from "@/config/business";

export default function ServiceAreas() {
  return (
    <section className="border-y border-slate-800/10 bg-paper-dim py-14">
      <div className="container-wide flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-copper">
            Service Area
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-slate-900">
            Proudly serving {businessConfig.businessCity} and nearby communities.
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {businessConfig.serviceArea.map((area) => (
            <span
              key={area}
              className="rounded-sm border border-slate-800/15 bg-white px-3 py-1.5 text-sm text-slate-700"
            >
              {area}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
