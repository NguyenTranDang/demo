import { businessConfig } from "@/config/business";

export default function FAQ() {
  return (
    <section id="faq" className="bg-paper py-20">
      <div className="container-wide max-w-3xl">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-copper">
          FAQ
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          Common questions.
        </h2>

        <div className="mt-10 divide-y divide-slate-800/10 border-t border-slate-800/10">
          {businessConfig.faq.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-slate-900">
                {item.question}
                <span className="shrink-0 text-copper transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
