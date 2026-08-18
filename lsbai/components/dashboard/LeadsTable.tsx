"use client";

import { useState } from "react";
import { businessConfig } from "@/config/business";
import { STATUS_LABELS, URGENCY_LABELS, type Lead, type LeadStatus } from "@/types/lead";

const ALL_STATUSES: LeadStatus[] = [
  "NEW",
  "QUALIFIED",
  "CONTACTED",
  "APPOINTMENT_BOOKED",
  "WON",
  "LOST",
];

const STATUS_STYLES: Record<LeadStatus, string> = {
  NEW: "bg-steel/15 text-steel-dark",
  QUALIFIED: "bg-copper/15 text-copper-dark",
  CONTACTED: "bg-amber-100 text-amber-800",
  APPOINTMENT_BOOKED: "bg-emerald-100 text-emerald-800",
  WON: "bg-emerald-600/15 text-emerald-800",
  LOST: "bg-slate-200 text-slate-500",
};

export default function LeadsTable({
  leads,
  onStatusChange,
}: {
  leads: Lead[];
  onStatusChange: (id: string, status: LeadStatus) => void;
}) {
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  async function handleChange(id: string, status: LeadStatus) {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lead_status: status }),
      });
      if (res.ok) {
        onStatusChange(id, status);
      }
    } finally {
      setUpdatingId(null);
    }
  }

  if (leads.length === 0) {
    return (
      <div className="rounded-sm border border-dashed border-slate-800/20 bg-white p-10 text-center">
        <p className="font-display text-base font-semibold text-slate-900">No leads yet</p>
        <p className="mt-1 text-sm text-slate-500">
          New leads from the website and AI assistant will show up here.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-sm border border-slate-800/10 bg-white">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead>
          <tr className="border-b border-slate-800/10 text-xs uppercase tracking-wide text-slate-500">
            <th className="px-4 py-3 font-medium">Name</th>
            <th className="px-4 py-3 font-medium">Service</th>
            <th className="px-4 py-3 font-medium">ZIP</th>
            <th className="px-4 py-3 font-medium">Urgency</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Date</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => {
            const serviceLabel =
              businessConfig.services.find((s) => s.key === lead.service)?.label ??
              (lead.service === "not_sure" ? "Not sure" : "—");
            return (
              <tr key={lead.id} className="border-b border-slate-800/5 last:border-0">
                <td className="px-4 py-3">
                  <p className="font-medium text-slate-900">{lead.name}</p>
                  <p className="text-xs text-slate-500">{lead.phone}</p>
                  {lead.is_demo && (
                    <span className="mt-1 inline-block rounded-sm bg-slate-100 px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-slate-400">
                      Demo
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-slate-700">{serviceLabel}</td>
                <td className="px-4 py-3 text-slate-700">{lead.zip_code}</td>
                <td className="px-4 py-3 text-slate-700">
                  {lead.urgency ? URGENCY_LABELS[lead.urgency] : "—"}
                </td>
                <td className="px-4 py-3">
                  <select
                    value={lead.lead_status}
                    disabled={updatingId === lead.id}
                    onChange={(e) => handleChange(lead.id, e.target.value as LeadStatus)}
                    className={`rounded-sm border-0 px-2 py-1 text-xs font-semibold ${STATUS_STYLES[lead.lead_status]}`}
                  >
                    {ALL_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {STATUS_LABELS[status]}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3 text-slate-500">
                  {new Date(lead.created_at).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                  })}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
