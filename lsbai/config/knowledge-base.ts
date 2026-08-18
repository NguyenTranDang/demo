import { businessConfig } from "./business";

/**
 * AI KNOWLEDGE BASE
 * ------------------------------------------------------------------
 * This is the ONLY factual context the AI assistant is given about
 * the business. It is built from businessConfig so it stays in sync
 * automatically when the business config changes.
 *
 * The assistant is instructed (see lib/ai/system-prompt.ts) to answer
 * only from this knowledge base, and to say it doesn't know rather
 * than invent prices, guarantees, availability, or policies.
 * ------------------------------------------------------------------
 */
export function buildKnowledgeBaseText(): string {
  const b = businessConfig;

  const servicesList = b.services
    .map((s) => `- ${s.label}: ${s.description}`)
    .join("\n");

  const faqList = b.faq.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join("\n\n");

  return `
COMPANY: ${b.businessName}
LOCATION: ${b.businessLocation}
SERVICE AREA: ${b.serviceArea.join(", ")}
HOURS: ${b.businessHours}
PHONE: ${b.businessPhoneDisplay}

SERVICES OFFERED:
${servicesList}

TRUST INFORMATION (ONLY facts you may state — do not add certifications, awards, or statistics not listed here):
${b.trustIndicators.join(", ")}

FREQUENTLY ASKED QUESTIONS:
${faqList}

RULES:
- Never state a specific price, discount, or dollar estimate. All pricing requires a free estimate.
- Never promise a specific appointment date/time — only that the team will follow up or that the visitor can pick a time via the booking link.
- Never claim an insurance company will approve or cover anything.
- Never invent certifications, awards, guarantees, or company policies not listed above.
- If asked something not covered here, say you don't have that information but can have the team follow up.
`.trim();
}

export default buildKnowledgeBaseText;
