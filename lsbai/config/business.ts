/**
 * MASTER BUSINESS CONFIGURATION
 * ------------------------------------------------------------------
 * This is the single file that makes LSBAI reusable across clients.
 * Everything the website, AI assistant, dashboard, and emails say
 * about the business is derived from this object.
 *
 * To deploy for a new roofing company, duplicate this file's values
 * (or load them from a database/row keyed by tenant) — no other
 * file should ever hardcode a business name, city, phone number,
 * or service list.
 * ------------------------------------------------------------------
 */

export type ServiceKey =
  | "roof_repair"
  | "roof_replacement"
  | "storm_damage"
  | "roof_inspection";

export interface ServiceDefinition {
  key: ServiceKey;
  label: string;
  shortLabel: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ReviewItem {
  name: string;
  location: string;
  service: ServiceKey;
  quote: string;
  rating: number;
}

export interface ProjectItem {
  title: string;
  service: ServiceKey;
  location: string;
  description: string;
}

export interface BusinessConfig {
  businessName: string;
  businessShortName: string;
  businessLocation: string;
  businessCity: string;
  businessState: string;
  businessPhone: string;
  businessPhoneDisplay: string;
  businessEmail: string;
  serviceArea: string[];
  businessHours: string;
  logoInitials: string;
  brandColors: {
    primary: string;
    accent: string;
    dark: string;
  };
  services: ServiceDefinition[];
  trustIndicators: string[];
  faq: FaqItem[];
  reviews: ReviewItem[];
  projects: ProjectItem[];
  calendlyUrl: string;
  primaryCta: string;
  secondaryCta: string;
  heroHeadline: string;
  heroSubtitle: string;
  aiAssistantName: string;
  aiAssistantSubtitle: string;
}

export const businessConfig: BusinessConfig = {
  businessName: "Summit Roofing Co.",
  businessShortName: "Summit Roofing",
  businessLocation: "San Antonio, Texas",
  businessCity: "San Antonio",
  businessState: "TX",
  businessPhone: "+12105550142",
  businessPhoneDisplay: "(210) 555-0142",
  businessEmail: "office@summitroofingdemo.com",
  serviceArea: [
    "San Antonio",
    "New Braunfels",
    "Schertz",
    "Boerne",
    "Converse",
    "Universal City",
  ],
  businessHours: "Monday–Friday, 8 AM–6 PM. Saturday by appointment.",
  logoInitials: "SR",
  brandColors: {
    primary: "#3D6C87",
    accent: "#B5622C",
    dark: "#10151B",
  },
  services: [
    {
      key: "roof_repair",
      label: "Roof Repair",
      shortLabel: "Repair",
      description:
        "Targeted repairs for leaks, missing shingles, and localized damage — often completed same-week.",
    },
    {
      key: "roof_replacement",
      label: "Roof Replacement",
      shortLabel: "Replacement",
      description:
        "Full tear-off and replacement with durable materials suited to San Antonio's climate.",
    },
    {
      key: "storm_damage",
      label: "Storm Damage",
      shortLabel: "Storm Damage",
      description:
        "Inspection and repair after hail or wind events, with documentation to support insurance claims.",
    },
    {
      key: "roof_inspection",
      label: "Roof Inspection",
      shortLabel: "Inspection",
      description:
        "A thorough on-roof and attic inspection with a plain-language report of what we find.",
    },
  ],
  trustIndicators: [
    "Licensed & Insured",
    "Local Roofing Experts",
    "Free Estimates",
    "Fast Response",
  ],
  faq: [
    {
      question: "How much does a new roof cost?",
      answer:
        "It depends on your roof's size, pitch, and the materials you choose. We provide a free, no-obligation estimate after an on-site or virtual assessment.",
    },
    {
      question: "Do you work with insurance claims?",
      answer:
        "Yes. If your damage is storm-related, we can document the damage and work alongside your insurance adjuster throughout the claims process.",
    },
    {
      question: "How long does a roof replacement take?",
      answer:
        "Most residential replacements are completed in one to three days, weather permitting. We'll give you a specific timeline as part of your estimate.",
    },
    {
      question: "Do you offer free estimates?",
      answer:
        "Yes, every estimate is free and comes with no obligation to move forward.",
    },
    {
      question: "What areas do you serve?",
      answer:
        "We serve San Antonio and the surrounding communities, including New Braunfels, Schertz, Boerne, Converse, and Universal City.",
    },
  ],
  reviews: [
    {
      name: "Danielle M.",
      location: "San Antonio, TX",
      service: "roof_replacement",
      quote:
        "The crew was on time, cleaned up every day, and walked us through exactly what they were doing. Our new roof looks great.",
      rating: 5,
    },
    {
      name: "Carlos R.",
      location: "New Braunfels, TX",
      service: "storm_damage",
      quote:
        "After the hailstorm they came out within two days, documented everything for our insurance, and got the repair scheduled fast.",
      rating: 5,
    },
    {
      name: "Priya S.",
      location: "Schertz, TX",
      service: "roof_repair",
      quote:
        "Quick, honest, and didn't try to upsell us on a full replacement when a repair was all we needed.",
      rating: 5,
    },
  ],
  projects: [
    {
      title: "Full Replacement — Alamo Heights",
      service: "roof_replacement",
      location: "San Antonio, TX",
      description:
        "Complete tear-off and replacement of an aging composite shingle roof with impact-resistant shingles.",
    },
    {
      title: "Storm Damage Repair — Stone Oak",
      service: "storm_damage",
      location: "San Antonio, TX",
      description:
        "Hail damage assessment, insurance documentation, and full repair after a spring storm.",
    },
    {
      title: "Leak Repair — Boerne",
      service: "roof_repair",
      location: "Boerne, TX",
      description:
        "Diagnosed and sealed a recurring leak around a roof vent that had gone undetected for months.",
    },
  ],
  calendlyUrl:
    process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/your-roofing-demo/free-estimate",
  primaryCta: "Get My Free Estimate",
  secondaryCta: "Talk to Our AI Assistant",
  heroHeadline: "Professional Roofing. Fast, Reliable, Local.",
  heroSubtitle:
    "Get a free roofing estimate from trusted local roofing professionals.",
  aiAssistantName: "Summit Roofing AI Assistant",
  aiAssistantSubtitle: "Get help with your roofing project.",
};

export default businessConfig;
