import RoofDivider from "./RoofDivider";

const REASONS = [
  {
    title: "Local crews, local knowledge",
    body: "We know how San Antonio weather treats a roof — from summer heat to spring hail — and build accordingly.",
  },
  {
    title: "Straight answers on pricing",
    body: "Every estimate is free and written in plain language. No pressure to decide on the spot.",
  },
  {
    title: "Insurance-ready documentation",
    body: "For storm damage claims, we document what we find so you have what you need for your adjuster.",
  },
  {
    title: "Cleanup included",
    body: "Job sites are cleared of debris and nails before we consider the work finished.",
  },
];

export default function WhyChooseUs() {
  return (
    <>
      <div className="text-slate-950">
        <RoofDivider from="currentColor" />
      </div>
      <section className="bg-slate-950 py-20 text-paper">
        <div className="container-wide">
          <div className="max-w-xl">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-copper-light">
              Why Choose Us
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              What working with us actually looks like.
            </h2>
          </div>

          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {REASONS.map((reason) => (
              <div key={reason.title} className="border-t border-paper/15 pt-5">
                <h3 className="font-display text-lg font-semibold text-paper">{reason.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/70">{reason.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
