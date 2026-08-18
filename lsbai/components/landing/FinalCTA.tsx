import { businessConfig } from "@/config/business";
import RoofDivider from "./RoofDivider";
import EstimateForm from "./EstimateForm";

export default function FinalCTA() {
  return (
    <>
      <div className="text-slate-950">
        <RoofDivider from="currentColor" />
      </div>
      <section id="estimate" className="bg-slate-950 py-20 text-paper">
        <div className="container-wide grid gap-12 md:grid-cols-2 md:items-start">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Ready for a free estimate?
            </h2>
            <p className="mt-4 max-w-md text-paper/70">
              Tell us a bit about your project and the {businessConfig.businessShortName} team will
              follow up — or talk to our AI assistant for instant answers right now.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                data-open-assistant
                className="rounded-sm border border-paper/25 px-6 py-3 text-center text-sm font-semibold text-paper transition-colors hover:border-paper/50 hover:bg-paper/5"
              >
                {businessConfig.secondaryCta}
              </button>
              <a
                href={`tel:${businessConfig.businessPhone}`}
                className="rounded-sm px-6 py-3 text-center text-sm font-semibold text-paper/70 underline underline-offset-4 hover:text-paper"
              >
                Or call {businessConfig.businessPhoneDisplay}
              </a>
            </div>
          </div>

          <EstimateForm />
        </div>
      </section>
    </>
  );
}
