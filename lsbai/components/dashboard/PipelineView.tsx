import { LEAD_STATUS_ORDER, STATUS_LABELS, type Lead } from "@/types/lead";

export default function PipelineView({ leads }: { leads: Lead[] }) {
  const counts = LEAD_STATUS_ORDER.map((status) => ({
    status,
    count: leads.filter((l) => l.lead_status === status).length,
  }));
  const max = Math.max(1, ...counts.map((c) => c.count));

  return (
    <div className="rounded-sm border border-slate-800/10 bg-white p-6">
      <p className="font-display text-base font-semibold text-slate-900">Lead Pipeline</p>
      <div className="mt-5 flex flex-col gap-3">
        {counts.map((c) => (
          <div key={c.status} className="flex items-center gap-3">
            <span className="w-36 shrink-0 text-xs font-medium uppercase tracking-wide text-slate-500">
              {STATUS_LABELS[c.status]}
            </span>
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-copper transition-all"
                style={{ width: `${(c.count / max) * 100}%` }}
              />
            </div>
            <span className="w-6 shrink-0 text-right font-display text-sm font-semibold text-slate-900">
              {c.count}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-slate-400">
        NEW → QUALIFIED → CONTACTED → APPOINTMENT BOOKED → WON
      </p>
    </div>
  );
}
