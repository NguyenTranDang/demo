import type { PropertyType, Urgency } from "./lead";
import type { ServiceKey } from "@/config/business";

export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: number;
}

/**
 * Partial lead info collected so far during the conversation.
 * The assistant fills this in turn by turn rather than showing
 * the visitor a form.
 */
export interface QualificationState {
  service: ServiceKey | "not_sure" | null;
  property_type: PropertyType | null;
  zip_code: string | null;
  project_description: string | null;
  urgency: Urgency | null;
  name: string | null;
  phone: string | null;
  email: string | null;
}

export const EMPTY_QUALIFICATION_STATE: QualificationState = {
  service: null,
  property_type: null,
  zip_code: null,
  project_description: null,
  urgency: null,
  name: null,
  phone: null,
  email: null,
};

export function isQualificationComplete(q: QualificationState): boolean {
  return Boolean(
    q.service &&
      q.property_type &&
      q.zip_code &&
      q.urgency &&
      q.name &&
      q.phone &&
      q.email
  );
}
