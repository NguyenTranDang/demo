const STEPS = [
  {
    title: "Tell us what's going on",
    body: "Reach out through the website, our AI assistant, or by phone with a quick description of the problem.",
  },
  {
    title: "Free estimate",
    body: "We assess the roof and provide a written, no-obligation estimate.",
  },
  {
    title: "Schedule the work",
    body: "Once you approve, we schedule the crew and walk you through what to expect.",
  },
  {
    title: "Repair or replacement",
    body: "Our crew completes the work and cleans the site thoroughly before wrapping up.",
  },
  {
    title: "Final walkthrough",
    body: "We review the finished roof with you before considering the job complete.",
  },
];

export default function Process() {
  return (
    <section id="process" className="bg-paper py-20">
      <div className="container-wide">
        <div className="max-w-xl">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-copper">
            Our Process
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            From first call to finished roof.
          </h2>
        </div>

        <ol className="mt-12 grid gap-8 md:grid-cols-5 md:gap-4">
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative pl-0">
              <div className="flex items-baseline gap-3 md:block">
                <span className="font-display text-3xl font-semibold text-copper/50">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-base font-semibold text-slate-900 md:mt-3">
                  {step.title}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.body}</p>
              {i < STEPS.length - 1 && (
                <div className="mt-6 hidden h-px w-full bg-slate-800/10 md:block" aria-hidden="true" />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
