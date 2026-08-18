import { NextRequest, NextResponse } from "next/server";
import { updateLeadStatus } from "@/lib/leads";
import type { LeadStatus } from "@/types/lead";

export const runtime = "nodejs";

const VALID_STATUSES: LeadStatus[] = [
  "NEW",
  "QUALIFIED",
  "CONTACTED",
  "APPOINTMENT_BOOKED",
  "WON",
  "LOST",
];

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  let body: { lead_status?: LeadStatus };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!body.lead_status || !VALID_STATUSES.includes(body.lead_status)) {
    return NextResponse.json({ error: "Invalid or missing lead_status." }, { status: 400 });
  }

  try {
    const lead = await updateLeadStatus(params.id, body.lead_status);
    if (!lead) {
      return NextResponse.json({ error: "Lead not found." }, { status: 404 });
    }
    return NextResponse.json({ lead });
  } catch (err) {
    console.error("PATCH /api/leads/[id] error:", err);
    return NextResponse.json({ error: "Could not update lead." }, { status: 500 });
  }
}
