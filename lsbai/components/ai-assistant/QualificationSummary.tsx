import type { QualificationState } from "@/types/chat";

const FIELDS: { key: keyof QualificationState; label: string }[] = [
  { key: "service", label: "Service" },
  { key: "property_type", label: "Property" },
  { key: "zip_code", label: "ZIP" },
  { key: "urgency", label: "Urgency" },
  { key: "name", label: "Name" },
  { key: "phone", label: "Phone" },
  { key: "email", label: "Email" },
];

export default function QualificationSummary({
  qualification,
}: {
  qualification: QualificationState;
}) {
  const filled = FIELDS.filter((f) => qualification[f.key]);
  if (filled.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5 pt-1">
      {FIELDS.map((f) => {
        const has = Boolean(qualification[f.key]);
        return (
          <span
            key={f.key}
            className={`rounded-sm px-2 py-1 text-[10px] font-medium uppercase tracking-wide ${
              has ? "bg-copper/15 text-copper-dark" : "bg-slate-100 text-slate-400"
            }`}
          >
            {f.label}
          </span>
        );
      })}
    </div>
  );
}
