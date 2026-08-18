import { Resend } from "resend";
import { businessConfig } from "@/config/business";
import { URGENCY_LABELS, type Lead } from "@/types/lead";

const resendApiKey = process.env.RESEND_API_KEY;
const notificationEmail = process.env.LEAD_NOTIFICATION_EMAIL;

const resend = resendApiKey ? new Resend(resendApiKey) : null;

export interface NotifyResult {
  sent: boolean;
  demo: boolean;
  error?: string;
}

/**
 * Sends the "new lead" notification email to the business owner.
 * Falls back to a no-op "demo" result when Resend isn't configured,
 * so the rest of the lead flow keeps working without real credentials.
 */
export async function sendLeadNotification(lead: Lead): Promise<NotifyResult> {
  if (!resend || !notificationEmail) {
    return { sent: false, demo: true };
  }

  const serviceLabel =
    businessConfig.services.find((s) => s.key === lead.service)?.label ??
    (lead.service === "not_sure" ? "Not sure yet" : "—");

  const urgencyLabel = lead.urgency ? URGENCY_LABELS[lead.urgency] : "—";
  const propertyLabel =
    lead.property_type === "commercial"
      ? "Commercial"
      : lead.property_type === "residential"
      ? "Residential"
      : "—";

  try {
    const result = await resend.emails.send({
      from: `${businessConfig.businessShortName} Leads <leads@${
        process.env.RESEND_SENDING_DOMAIN || "notifications.example.com"
      }>`,
      to: notificationEmail,
      subject: `🔥 New Roofing Lead — ${businessConfig.businessShortName}`,
      text: [
        "New qualified lead received.",
        "",
        `Name: ${lead.name}`,
        `Phone: ${lead.phone}`,
        `Email: ${lead.email}`,
        "",
        `ZIP: ${lead.zip_code}`,
        `Service: ${serviceLabel}`,
        `Property: ${propertyLabel}`,
        `Urgency: ${urgencyLabel}`,
        "",
        `Project: ${lead.project_description || "—"}`,
      ].join("\n"),
    });

    if (result.error) {
      return { sent: false, demo: false, error: result.error.message };
    }
    return { sent: true, demo: false };
  } catch (err) {
    return {
      sent: false,
      demo: false,
      error: err instanceof Error ? err.message : "Unknown email error",
    };
  }
}
