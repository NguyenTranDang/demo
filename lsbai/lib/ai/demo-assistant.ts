import { businessConfig } from "@/config/business";
import type { QualificationState } from "@/types/chat";
import type { ServiceKey } from "@/config/business";
import type { Urgency } from "@/types/lead";

export interface AssistantTurnResult {
  reply: string;
  qualification: QualificationState;
  ready_to_submit: boolean;
}

const EMAIL_RE = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
const PHONE_RE = /(\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/;
const ZIP_RE = /\b\d{5}\b/;

function detectService(text: string): ServiceKey | "not_sure" | null {
  const t = text.toLowerCase();
  if (/replace|new roof|full roof/.test(t)) return "roof_replacement";
  if (/storm|hail|wind damage/.test(t)) return "storm_damage";
  if (/inspect/.test(t)) return "roof_inspection";
  if (/leak|repair|fix|missing shingle/.test(t)) return "roof_repair";
  if (/not sure|don'?t know|unsure/.test(t)) return "not_sure";
  return null;
}

function detectProperty(text: string): "residential" | "commercial" | null {
  const t = text.toLowerCase();
  if (/commercial|business|office|retail|warehouse/.test(t)) return "commercial";
  if (/residential|home|house|condo|apartment/.test(t)) return "residential";
  return null;
}

function detectUrgency(text: string): Urgency | null {
  const t = text.toLowerCase();
  if (/emergency|urgent|asap|right away|actively leaking/.test(t)) return "emergency";
  if (/few days|this week|couple days/.test(t)) return "within_a_few_days";
  if (/few weeks|this month|couple weeks/.test(t)) return "within_a_few_weeks";
  if (/just looking|researching|not in a rush|no rush/.test(t)) return "just_researching";
  return null;
}

function extractName(text: string, alreadyAsked: boolean): string | null {
  if (!alreadyAsked) return null;
  const cleaned = text.replace(/^(my name is|i'?m|this is)\s+/i, "").trim();
  if (cleaned.length > 1 && cleaned.length < 60 && !EMAIL_RE.test(cleaned) && !PHONE_RE.test(cleaned)) {
    return cleaned.split(/[.,\n]/)[0].trim();
  }
  return null;
}

const QUESTIONS: Array<{
  key: keyof QualificationState;
  ask: () => string;
}> = [
  {
    key: "service",
    ask: () =>
      `Happy to help. What do you need — roof repair, a full replacement, storm damage help, or an inspection?`,
  },
  {
    key: "property_type",
    ask: () => `Got it. Is this for a residential or commercial property?`,
  },
  {
    key: "zip_code",
    ask: () => `Thanks. What's the ZIP code for the property?`,
  },
  {
    key: "urgency",
    ask: () =>
      `Understood. How soon are you looking to get this done — emergency, within a few days, within a few weeks, or just researching for now?`,
  },
  {
    key: "name",
    ask: () => `Great, I can get this over to the team. What's your name?`,
  },
  {
    key: "phone",
    ask: () => `Thanks! What's the best phone number to reach you?`,
  },
  {
    key: "email",
    ask: () => `And what's your email address?`,
  },
];

const GREETING = `Hi! I'm the ${businessConfig.aiAssistantName}. I can answer quick questions about ${businessConfig.businessShortName} or help get you a free estimate. What's going on with your roof?`;

export function runDemoAssistantTurn(
  userMessage: string,
  history: { role: string; content: string }[],
  current: QualificationState
): AssistantTurnResult {
  const q: QualificationState = { ...current };
  const text = userMessage.trim();
  const isFirstUserTurn = history.filter((m) => m.role === "user").length === 0;

  if (isFirstUserTurn && !text) {
    return { reply: GREETING, qualification: q, ready_to_submit: false };
  }

  // Basic FAQ shortcuts before falling into the qualification funnel.
  const lower = text.toLowerCase();
  if (/are you (a |an )?(ai|bot|human)/.test(lower)) {
    return {
      reply: `Yes, I'm an AI assistant for ${businessConfig.businessShortName}. I can answer basic questions and help get your project in front of the team. What's going on with your roof?`,
      qualification: q,
      ready_to_submit: false,
    };
  }
  if (/hour|open|close/.test(lower) && !q.service) {
    return {
      reply: `We're open ${businessConfig.businessHours} Now, what can I help you with — repair, replacement, storm damage, or an inspection?`,
      qualification: q,
      ready_to_submit: false,
    };
  }
  if (/price|cost|how much/.test(lower) && !EMAIL_RE.test(lower)) {
    return {
      reply: `I don't have exact pricing since it depends on your roof's size and the work needed — but every estimate is free with no obligation. Let's get you one: is this repair, replacement, storm damage, or an inspection?`,
      qualification: q,
      ready_to_submit: false,
    };
  }

  // Extraction based on which question we most recently asked.
  const nextQuestionBeforeThisTurn = QUESTIONS.find((qq) => !q[qq.key]);

  if (!q.service) {
    q.service = detectService(text) ?? q.service;
  }
  if (!q.property_type) {
    q.property_type = detectProperty(text) ?? q.property_type;
  }
  if (!q.zip_code) {
    const zipMatch = text.match(ZIP_RE);
    if (zipMatch) q.zip_code = zipMatch[0];
  }
  if (!q.urgency) {
    q.urgency = detectUrgency(text) ?? q.urgency;
  }
  if (!q.name && nextQuestionBeforeThisTurn?.key === "name") {
    q.name = extractName(text, true);
  }
  if (!q.phone) {
    const phoneMatch = text.match(PHONE_RE);
    if (phoneMatch) q.phone = phoneMatch[0];
  }
  if (!q.email) {
    const emailMatch = text.match(EMAIL_RE);
    if (emailMatch) q.email = emailMatch[0];
  }
  if (!q.project_description && text.length > 12 && nextQuestionBeforeThisTurn?.key === "service") {
    q.project_description = text;
  } else if (!q.project_description && text.length > 12) {
    q.project_description = text;
  }

  const nextQuestion = QUESTIONS.find((qq) => !q[qq.key]);

  if (!nextQuestion) {
    return {
      reply: `Thanks! Your request has been sent to ${businessConfig.businessName}. Would you like to schedule an estimate now, or would you rather we call you first?`,
      qualification: q,
      ready_to_submit: true,
    };
  }

  return {
    reply: nextQuestion.ask(),
    qualification: q,
    ready_to_submit: false,
  };
}

export const DEMO_GREETING = GREETING;
