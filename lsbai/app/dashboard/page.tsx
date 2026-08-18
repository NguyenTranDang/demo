"use client";

import { useEffect, useState } from "react";
import { businessConfig } from "@/config/business";
import StatsCards from "@/components/dashboard/StatsCards";
import PipelineView from "@/components/dashboard/PipelineView";
import LeadsTable from "@/components/dashboard/LeadsTable";
import type { Lead, LeadStatus } from "@/types/lead";

export default function DashboardPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [creatingDemo, setCreatingDemo] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  async function loadLeads() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/leads", { cache: "no-store" });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setLeads(data.leads ?? []);
    } catch {
      setError("Could not load leads right now. Try refreshing the page.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadLeads();
  }, []);

  function handleStatusChange(id: string, status: LeadStatus) {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, lead_status: status } : l)));
  }

  async function handleCreateDemoLead() {
    setCreatingDemo(true);
    setNotice(null);
    try {
      const res = await fetch("/api/leads/demo", { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        setNotice(data.error || "Could not create a demo lead.");
        return;
      }
      setLeads((prev) => [data.lead, ...prev]);
      setNotice(
        data.notification?.demo
          ? "🔥 Demo lead created. (Notification email skipped — Demo Mode.)"
          : "🔥 Demo lead created and notification sent."
      );
    } catch {
      setNotice("Could not create a demo lead. Please try again.");
    } finally {
      setCreatingDemo(false);
    }
  }

  return (
    <div className="min-h-screen bg-paper-dim">
      <header className="border-b border-slate-800/10 bg-white">
        <div className="container-wide flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-copper">
              LSBAI Dashboard
            </p>
            <h1 className="mt-1 font-display text-2xl font-semibold text-slate-900">
              {businessConfig.businessName}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="rounded-sm border border-slate-800/15 bg-paper px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
              Demo Mode
            </span>
            <button
              type="button"
              onClick={handleCreateDemoLead}
              disabled={creatingDemo}
              className="rounded-sm bg-copper px-4 py-2 text-sm font-semibold text-paper hover:bg-copper-dark disabled:opacity-60"
            >
              {creatingDemo ? "Creating…" : "Create Demo Lead"}
            </button>
            <a
              href="/"
              className="rounded-sm border border-slate-800/15 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              View Website
            </a>
          </div>
        </div>
      </header>

      <main className="container-wide py-10">
        {notice && (
          <p className="mb-6 rounded-sm border border-copper/30 bg-copper/10 px-4 py-2.5 text-sm text-copper-dark">
            {notice}
          </p>
        )}
        {error && (
          <p role="alert" className="mb-6 rounded-sm border border-signal/30 bg-signal/10 px-4 py-2.5 text-sm text-signal">
            {error}
          </p>
        )}

        {loading ? (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-24 animate-pulse rounded-sm bg-slate-200/60" />
            ))}
          </div>
        ) : (
          <>
            <StatsCards leads={leads} />
            <div className="mt-6">
              <PipelineView leads={leads} />
            </div>
            <div className="mt-6">
              <h2 className="mb-3 font-display text-lg font-semibold text-slate-900">Leads</h2>
              <LeadsTable leads={leads} onStatusChange={handleStatusChange} />
            </div>
          </>
        )}
      </main>
    </div>
  );
}
