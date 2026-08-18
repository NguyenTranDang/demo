import { NextRequest, NextResponse } from "next/server";
import { createLead, getAllLeads } from "@/lib/leads";
import { sendLeadNotification } from "@/lib/notify";
import type { NewLeadInput } from "@/types/lead";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ZIP_RE = /^\d{5}$/;

function validate(input: Partial<NewLeadInput>): string | null {
  if (!input.name || input.name.trim().length < 2) return "Please provide a name.";
  if (!input.phone || input.phone.replace(/\D/g, "").length < 10)
    return "Please provide a valid phone number.";
  if (!input.email || !EMAIL_RE.test(input.email)) return "Please provide a valid email address.";
  if (!input.zip_code || !ZIP_RE.test(input.zip_code)) return "Please provide a valid 5-digit ZIP code.";
  return null;
}

export async function GET() {
  try {
    const leads = await getAllLeads();
    return NextResponse.json({ leads });
  } catch (err) {
    console.error("GET /api/leads error:", err);
    return NextResponse.json({ error: "Could not load leads." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  let body: Partial<NewLeadInput>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const validationError = validate(body);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  try {
    const lead = await createLead({
      name: body.name!.trim(),
      phone: body.phone!.trim(),
      email: body.email!.trim(),
      zip_code: body.zip_code!.trim(),
      property_type: body.property_type ?? null,
      service: body.service ?? null,
      project_description: body.project_description ?? "",
      urgency: body.urgency ?? null,
      is_demo: body.is_demo ?? false,
    });

    const notification = await sendLeadNotification(lead);

    return NextResponse.json({ lead, notification }, { status: 201 });
  } catch (err) {
    console.error("POST /api/leads error:", err);
    return NextResponse.json({ error: "Could not create lead. Please try again." }, { status: 500 });
  }
}
