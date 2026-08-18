import type { Lead, LeadStatus, NewLeadInput } from "@/types/lead";

/**
 * In-memory demo lead store.
 *
 * This exists so the entire product (chat → lead → dashboard) can be
 * demonstrated with zero external services configured. It is NOT a
 * database: data lives only in server memory for the current process
 * and resets on redeploy or cold start. That's expected for a sales
 * demo. Once SUPABASE_URL / SUPABASE_ANON_KEY are set, real leads are
 * written to Supabase instead (see lib/leads.ts).
 *
 * We stash the store on globalThis so it survives Next.js dev-mode
 * hot reloads within the same process.
 */

type Store = { leads: Lead[] };

const globalForDemo = globalThis as unknown as { __lsbaiDemoStore?: Store };

function seedLeads(): Lead[] {
  const now = Date.now();
  const mk = (overrides: Partial<Lead>, minutesAgo: number): Lead => ({
    id: crypto.randomUUID(),
    name: "Sample Lead",
    phone: "(210) 555-0100",
    email: "sample@example.com",
    zip_code: "78245",
    property_type: "residential",
    service: "roof_repair",
    project_description: "Sample project description.",
    urgency: "within_a_few_days",
    lead_status: "NEW",
    created_at: new Date(now - minutesAgo * 60_000).toISOString(),
    is_demo: true,
    ...overrides,
  });

  return [
    mk(
      {
        name: "John Smith",
        phone: "(210) 555-0134",
        email: "john.smith@example.com",
        zip_code: "78245",
        service: "roof_replacement",
        property_type: "residential",
        urgency: "within_a_few_days",
        project_description: "Wants a full roof replacement after a home inspection flagged aging shingles.",
        lead_status: "NEW",
      },
      45
    ),
    mk(
      {
        name: "Sarah Lee",
        phone: "(210) 555-0177",
        email: "sarah.lee@example.com",
        zip_code: "78249",
        service: "roof_repair",
        property_type: "residential",
        urgency: "within_a_few_weeks",
        project_description: "Small leak near the chimney flashing.",
        lead_status: "CONTACTED",
      },
      180
    ),
    mk(
      {
        name: "Marcus Chen",
        phone: "(210) 555-0199",
        email: "marcus.chen@example.com",
        zip_code: "78230",
        service: "storm_damage",
        property_type: "residential",
        urgency: "emergency",
        project_description: "Hail damage after last week's storm, needs insurance documentation.",
        lead_status: "QUALIFIED",
      },
      600
    ),
    mk(
      {
        name: "Angela Torres",
        phone: "(210) 555-0161",
        email: "angela.torres@example.com",
        zip_code: "78209",
        service: "roof_inspection",
        property_type: "residential",
        urgency: "just_researching",
        project_description: "Considering selling the house, wants a condition report.",
        lead_status: "APPOINTMENT_BOOKED",
      },
      1440
    ),
    mk(
      {
        name: "Riverbend Retail Center",
        phone: "(210) 555-0188",
        email: "facilities@riverbendretail-demo.com",
        zip_code: "78216",
        service: "roof_replacement",
        property_type: "commercial",
        urgency: "within_a_few_weeks",
        project_description: "Flat commercial roof nearing end of life, evaluating replacement options.",
        lead_status: "WON",
      },
      2880
    ),
  ];
}

function getStore(): Store {
  if (!globalForDemo.__lsbaiDemoStore) {
    globalForDemo.__lsbaiDemoStore = { leads: seedLeads() };
  }
  return globalForDemo.__lsbaiDemoStore;
}

export function listDemoLeads(): Lead[] {
  return [...getStore().leads].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

export function createDemoLead(input: NewLeadInput): Lead {
  const lead: Lead = {
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
    lead_status: input.lead_status ?? "NEW",
    ...input,
  };
  getStore().leads.unshift(lead);
  return lead;
}

export function updateDemoLeadStatus(id: string, status: LeadStatus): Lead | null {
  const store = getStore();
  const lead = store.leads.find((l) => l.id === id);
  if (!lead) return null;
  lead.lead_status = status;
  return lead;
}

const RANDOM_DEMO_NAMES = [
  "Michael Carter",
  "Emily Rodriguez",
  "David Kim",
  "Jessica Nguyen",
  "Brian Walker",
];

export function createRandomDemoLead(): Lead {
  const name = RANDOM_DEMO_NAMES[Math.floor(Math.random() * RANDOM_DEMO_NAMES.length)];
  return createDemoLead({
    name,
    phone: "(210) 555-0142",
    email: `${name.toLowerCase().replace(" ", ".")}@example.com`,
    zip_code: "78245",
    property_type: "residential",
    service: "roof_replacement",
    project_description: "Roof showing signs of storm damage, wants a full replacement estimate.",
    urgency: "within_a_few_days",
  });
}
