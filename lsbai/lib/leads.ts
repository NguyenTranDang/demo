import { supabase, isSupabaseConfigured } from "./supabase";
import {
  createDemoLead,
  listDemoLeads,
  updateDemoLeadStatus,
} from "./demo-store";
import type { Lead, LeadStatus, NewLeadInput } from "@/types/lead";

const TABLE = "leads";

export async function getAllLeads(): Promise<Lead[]> {
  if (!isSupabaseConfigured || !supabase) {
    return listDemoLeads();
  }

  const { data, error } = await supabase
    .from(TABLE)
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Supabase getAllLeads error, falling back to demo data:", error.message);
    return listDemoLeads();
  }

  return (data as Lead[]) ?? [];
}

export async function createLead(input: NewLeadInput): Promise<Lead> {
  if (!isSupabaseConfigured || !supabase) {
    return createDemoLead(input);
  }

  const { data, error } = await supabase
    .from(TABLE)
    .insert([{ ...input, lead_status: input.lead_status ?? "NEW" }])
    .select()
    .single();

  if (error) {
    console.error("Supabase createLead error, falling back to demo store:", error.message);
    return createDemoLead(input);
  }

  return data as Lead;
}

export async function updateLeadStatus(id: string, status: LeadStatus): Promise<Lead | null> {
  if (!isSupabaseConfigured || !supabase) {
    return updateDemoLeadStatus(id, status);
  }

  const { data, error } = await supabase
    .from(TABLE)
    .update({ lead_status: status })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("Supabase updateLeadStatus error:", error.message);
    return updateDemoLeadStatus(id, status);
  }

  return data as Lead;
}
