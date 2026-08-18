"use client";

import { useState } from "react";
import { businessConfig, type ServiceKey } from "@/config/business";
import type { Urgency } from "@/types/lead";
import { URGENCY_LABELS } from "@/types/lead";

type FormState = {
  name: string;
  phone: string;
  email: string;
  zip_code: string;
  service: ServiceKey | "";
  property_type: "residential" | "commercial" | "";
  urgency: Urgency | "";
  project_description: string;
};

const INITIAL_STATE: FormState = {
  name: "",
  phone: "",
  email: "",
  zip_code: "",
  service: "",
  property_type: "",
  urgency: "",
  project_description: "",
};

export default function EstimateForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setError(null);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setError("Network error — please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-sm border border-paper/15 bg-paper/5 p-8 text-center">
        <p className="font-display text-lg font-semibold text-paper">
          Thanks! Your request has been sent to {businessConfig.businessName}.
        </p>
        <p className="mt-2 text-sm text-paper/70">
          Would you like to schedule an estimate now?
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={businessConfig.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm bg-copper px-5 py-2.5 text-sm font-semibold text-paper hover:bg-copper-light"
          >
            Schedule an Estimate
          </a>
          <button
            type="button"
            onClick={() => {
              setForm(INITIAL_STATE);
              setStatus("idle");
            }}
            className="rounded-sm border border-paper/25 px-5 py-2.5 text-sm font-semibold text-paper hover:bg-paper/5"
          >
            I&apos;ll Do It Later
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-sm bg-paper p-6 text-slate-900 shadow-panel sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm">
          Name
          <input
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className="rounded-sm border border-slate-800/20 px-3 py-2 text-sm"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Phone
          <input
            required
            type="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className="rounded-sm border border-slate-800/20 px-3 py-2 text-sm"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm sm:col-span-2">
          Email
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className="rounded-sm border border-slate-800/20 px-3 py-2 text-sm"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          ZIP code
          <input
            required
            pattern="\d{5}"
            title="5-digit ZIP code"
            value={form.zip_code}
            onChange={(e) => update("zip_code", e.target.value)}
            className="rounded-sm border border-slate-800/20 px-3 py-2 text-sm"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Property type
          <select
            value={form.property_type}
            onChange={(e) => update("property_type", e.target.value as FormState["property_type"])}
            className="rounded-sm border border-slate-800/20 px-3 py-2 text-sm"
          >
            <option value="">Select one</option>
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Service needed
          <select
            value={form.service}
            onChange={(e) => update("service", e.target.value as FormState["service"])}
            className="rounded-sm border border-slate-800/20 px-3 py-2 text-sm"
          >
            <option value="">Select one</option>
            {businessConfig.services.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Urgency
          <select
            value={form.urgency}
            onChange={(e) => update("urgency", e.target.value as FormState["urgency"])}
            className="rounded-sm border border-slate-800/20 px-3 py-2 text-sm"
          >
            <option value="">Select one</option>
            {Object.entries(URGENCY_LABELS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm sm:col-span-2">
          Tell us about the project
          <textarea
            rows={3}
            value={form.project_description}
            onChange={(e) => update("project_description", e.target.value)}
            className="rounded-sm border border-slate-800/20 px-3 py-2 text-sm"
          />
        </label>
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-sm bg-signal/10 px-3 py-2 text-sm text-signal">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 w-full rounded-sm bg-copper px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-copper-dark disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : businessConfig.primaryCta}
      </button>
    </form>
  );
}
