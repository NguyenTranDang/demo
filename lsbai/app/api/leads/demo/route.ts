import { NextResponse } from "next/server";
import { createLead } from "@/lib/leads";
import { sendLeadNotification } from "@/lib/notify";

export const runtime = "nodejs";

const NAMES = ["Michael Carter", "Emily Rodriguez", "David Kim", "Jessica Nguyen", "Brian Walker"];
const SERVICES = ["roof_repair", "roof_replacement", "storm_damage", "roof_inspection"] as const;
const URGENCIES = ["emergency", "within_a_few_days", "within_a_few_weeks", "just_researching"] as const;
const ZIPS = ["78245", "78249", "78230", "78209", "78216"];

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export async function POST() {
  const name = pick(NAMES);
  const service = pick(SERVICES);
  const urgency = pick(URGENCIES);

  try {
    const lead = await createLead({
      name,
      phone: "(210) 555-0142",
      email: `${name.toLowerCase().replace(" ", ".")}@example.com`,
      zip_code: pick(ZIPS),
      property_type: "residential",
      service,
      project_description:
        "Demo lead created to preview the dashboard experience — not a real customer request.",
      urgency,
      is_demo: true,
    });

    const notification = await sendLeadNotification(lead);
    return NextResponse.json({ lead, notification }, { status: 201 });
  } catch (err) {
    console.error("POST /api/leads/demo error:", err);
    return NextResponse.json({ error: "Could not create demo lead." }, { status: 500 });
  }
}
