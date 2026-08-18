import type { ServiceKey } from "@/config/business";

export type LeadStatus =
  | "NEW"
  | "QUALIFIED"
  | "CONTACTED"
  | "APPOINTMENT_BOOKED"
  | "WON"
  | "LOST";

export type PropertyType = "residential" | "commercial";

export type Urgency =
  | "emergency"
  | "within_a_few_days"
  | "within_a_few_weeks"
  | "just_researching";

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  zip_code: string;
  property_type: PropertyType | null;
  service: ServiceKey | "not_sure" | null;
  project_description: string;
  urgency: Urgency | null;
  lead_status: LeadStatus;
  created_at: string;
  is_demo?: boolean;
}

export type NewLeadInput = Omit<Lead, "id" | "created_at" | "lead_status"> & {
  lead_status?: LeadStatus;
};

export const URGENCY_LABELS: Record<Urgency, string> = {
  emergency: "Emergency",
  within_a_few_days: "Within a few days",
  within_a_few_weeks: "Within a few weeks",
  just_researching: "Just researching",
};

export const STATUS_LABELS: Record<LeadStatus, string> = {
  NEW: "New",
  QUALIFIED: "Qualified",
  CONTACTED: "Contacted",
  APPOINTMENT_BOOKED: "Appointment Booked",
  WON: "Won",
  LOST: "Lost",
};

export const LEAD_STATUS_ORDER: LeadStatus[] = [
  "NEW",
  "QUALIFIED",
  "CONTACTED",
  "APPOINTMENT_BOOKED",
  "WON",
];
