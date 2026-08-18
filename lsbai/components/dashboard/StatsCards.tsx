import type { Lead } from "@/types/lead";

function computeStats(leads: Lead[]) {
  const total = leads.length;
  const qualified = leads.filter((l) =>
    ["QUALIFIED", "CONTACTED", "APPOINTMENT_BOOKED", "WON"].includes(l.lead_status)
  ).length;
  const appointments = leads.filter((l) =>
    ["APPOINTMENT_BOOKED", "WON"].includes(l.lead_status)
  ).length;
  const conversionRate = total > 0 ? Math.round((appointments / total) * 100) : 0;

  return { total, qualified, appointments, conversionRate };
}

export default function StatsCards({ leads }: { leads: Lead[] }) {
  const stats = computeStats(leads);

  const cards = [
    { label: "Total Leads", value: stats.total },
    { label: "Qualified Leads", value: stats.qualified },
    { label: "Appointments", value: stats.appointments },
    { label: "Conversion Rate", value: `${stats.conversionRate}%` },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cards.map((card) => (
        <div key={card.label} className="rounded-sm border border-slate-800/10 bg-white p-5">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{card.label}</p>
          <p className="mt-2 font-display text-3xl font-semibold text-slate-900">{card.value}</p>
        </div>
      ))}
    </div>
  );
}
