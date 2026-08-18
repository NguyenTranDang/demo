"use client";

import { useState } from "react";
import { businessConfig } from "@/config/business";
import type { Lead } from "@/types/lead";

export default function LeadCapturedCard({ lead }: { lead: Lead }) {
  const [choice, setChoice] = useState<"none" | "schedule" | "later">("none");

  return (
    <div className="rounded-sm border border-copper/30 bg-copper/5 p-4">
      <p className="text-sm font-semibold text-copper-dark">🔥 Lead Captured</p>
      <p className="mt-1 text-sm text-slate-700">
        Thanks{lead.name ? `, ${lead.name.split(" ")[0]}` : ""}! Your request has been sent to{" "}
        {businessConfig.businessName}.
      </p>

      {choice === "none" && (
        <>
          <p className="mt-3 text-sm text-slate-700">Would you like to schedule an estimate?</p>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <a
              href={businessConfig.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setChoice("schedule")}
              className="rounded-sm bg-copper px-4 py-2 text-center text-sm font-semibold text-paper hover:bg-copper-dark"
            >
              Schedule an Estimate
            </a>
            <button
              type="button"
              onClick={() => setChoice("later")}
              className="rounded-sm border border-slate-800/20 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              I&apos;ll Do It Later
            </button>
          </div>
        </>
      )}

      {choice === "schedule" && (
        <p className="mt-3 text-sm text-slate-600">
          Opening the scheduling page in a new tab. See you soon!
        </p>
      )}
      {choice === "later" && (
        <p className="mt-3 text-sm text-slate-600">
          No problem — the {businessConfig.businessShortName} team will follow up shortly.
        </p>
      )}
    </div>
  );
}
