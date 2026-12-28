/**
 * Complete People filter catalog — C02 / C05 PNG spec.
 * All 13 filter groups, all individual fields.
 * availability reflects current backend contract status.
 */

import type { FilterDefinition } from "./filter-types"

export const PEOPLE_FILTER_CATALOG: FilterDefinition[] = [
  // ── Quick access ───────────────────────────────────────────────────────
  {
    id: "quick_buying_role",
    label: "Buying role",
    group: "Quick access",
    apiParam: "buying_role",
    input: { type: "boolean", label: "Has buying authority" },
    availability: "preview",
  },
  {
    id: "quick_verified_email",
    label: "Verified email only",
    group: "Quick access",
    apiParam: "email_verified",
    input: { type: "boolean", label: "Email verified" },
    availability: "live",
  },
  {
    id: "quick_decision_maker",
    label: "Decision maker",
    group: "Quick access",
    apiParam: "is_decision_maker",
    input: { type: "boolean", label: "Decision maker" },
    availability: "preview",
  },

  // ── Exclusions & lists ─────────────────────────────────────────────────
  {
    id: "exclude_list_ids",
    label: "Exclude people in lists",
    group: "Exclusions & lists",
    apiParam: "exclude_list_ids",
    input: {
      type: "include-exclude",
      options: [],
      searchable: true,
    },
    availability: "blocked_api",
    hint: "Requires Lists API",
  },
  {
    id: "include_list_ids",
    label: "Include people in lists",
    group: "Exclusions & lists",
    apiParam: "include_list_ids",
    input: {
      type: "include-exclude",
      options: [],
      searchable: true,
    },
    availability: "blocked_api",
    hint: "Requires Lists API",
  },

  // ── Contact availability ───────────────────────────────────────────────
  {
    id: "email_status",
    label: "Email status",
    group: "Contact availability",
    apiParam: "email_status",
    input: {
      type: "multi-select",
      options: [
        { label: "Verified", value: "verified" },
        { label: "Pending", value: "pending" },
        { label: "Unknown", value: "unknown" },
        { label: "Unavailable", value: "unavailable" },
      ],
    },
    availability: "live",
  },
  {
    id: "has_phone",
    label: "Has phone number",
    group: "Contact availability",
    apiParam: "has_phone",
    input: { type: "boolean", label: "Phone number available" },
    availability: "live",
  },
  {
    id: "has_linkedin",
    label: "Has LinkedIn profile",
    group: "Contact availability",
    apiParam: "has_linkedin",
    input: { type: "boolean", label: "LinkedIn profile available" },
    availability: "preview",
  },

  // ── Job title & experience ─────────────────────────────────────────────
  {
    id: "current_job_title",
    label: "Current job title",
    group: "Job title & experience",
    apiParam: "job_title",
    input: { type: "text", placeholder: "e.g. Director of Operations" },
    availability: "live",
  },
  {
    id: "seniority",
    label: "Seniority",
    group: "Job title & experience",
    apiParam: "seniority",
    input: {
      type: "multi-select",
      options: [
        { label: "C-Suite", value: "c_suite" },
        { label: "VP", value: "vp" },
        { label: "Director", value: "director" },
        { label: "Manager", value: "manager" },
        { label: "Senior", value: "senior" },
        { label: "Individual contributor", value: "ic" },
      ],
    },
    availability: "live",
  },
  {
    id: "current_position_tenure",
    label: "Current position tenure",
    group: "Job title & experience",
    apiParam: "tenure_years",
    input: {
      type: "multi-select",
      options: [
        { label: "< 1 year", value: "0-1" },
        { label: "1–3 years", value: "1-3" },
        { label: "3–5 years", value: "3-5" },
        { label: "5–10 years", value: "5-10" },
        { label: "> 10 years", value: "10+" },
      ],
    },
    availability: "preview",
  },
  {
    id: "department",
    label: "Department",
    group: "Job title & experience",
    apiParam: "department",
    input: {
      type: "multi-select",
      searchable: true,
      options: [
        { label: "Engineering", value: "engineering" },
        { label: "Sales", value: "sales" },
        { label: "Marketing", value: "marketing" },
        { label: "Operations", value: "operations" },
        { label: "Finance", value: "finance" },
        { label: "HR", value: "hr" },
        { label: "Product", value: "product" },
        { label: "Legal", value: "legal" },
        { label: "Executive", value: "executive" },
      ],
    },
    availability: "live",
  },

  // ── Location ───────────────────────────────────────────────────────────
  {
    id: "person_country",
    label: "Country",
    group: "Location",
    apiParam: "country",
    input: {
      type: "multi-select",
      searchable: true,
      options: [
        { label: "United States", value: "US" },
        { label: "Mexico", value: "MX" },
        { label: "Canada", value: "CA" },
        { label: "United Kingdom", value: "GB" },
      ],
    },
    availability: "live",
  },
  {
    id: "person_state",
    label: "State / region",
    group: "Location",
    apiParam: "state",
    input: { type: "text", placeholder: "e.g. Texas" },
    availability: "live",
  },
  {
    id: "person_city",
    label: "City",
    group: "Location",
    apiParam: "city",
    input: { type: "text", placeholder: "e.g. Austin" },
    availability: "preview",
  },

  // ── Profile ────────────────────────────────────────────────────────────
  {
    id: "languages",
    label: "Languages",
    group: "Profile",
    apiParam: "languages",
    input: {
      type: "multi-select",
      searchable: true,
      options: [
        { label: "English", value: "en" },
        { label: "Spanish", value: "es" },
        { label: "French", value: "fr" },
        { label: "Portuguese", value: "pt" },
        { label: "German", value: "de" },
        { label: "Chinese", value: "zh" },
      ],
    },
    availability: "preview",
  },
  {
    id: "skills",
    label: "Skills",
    group: "Profile",
    apiParam: "skills",
    input: { type: "text", placeholder: "e.g. Procurement, SAP" },
    availability: "preview",
  },

  // ── Company information ────────────────────────────────────────────────
  {
    id: "current_company_name",
    label: "Current company",
    group: "Company information",
    apiParam: "company_name",
    input: { type: "text", placeholder: "Company name or domain" },
    availability: "live",
  },
  {
    id: "company_industry",
    label: "Industry",
    group: "Company information",
    apiParam: "industry",
    input: {
      type: "multi-select",
      searchable: true,
      options: [
        { label: "Healthcare & life sciences", value: "healthcare" },
        { label: "Medical equipment", value: "medical_equipment" },
        { label: "Technology", value: "technology" },
        { label: "Financial services", value: "finance" },
        { label: "Manufacturing", value: "manufacturing" },
        { label: "Retail", value: "retail" },
        { label: "Energy", value: "energy" },
        { label: "Education", value: "education" },
        { label: "Government", value: "government" },
      ],
    },
    availability: "live",
  },

  // ── Company location ───────────────────────────────────────────────────
  {
    id: "company_country",
    label: "Company country",
    group: "Company location",
    apiParam: "company_country",
    input: {
      type: "multi-select",
      searchable: true,
      options: [
        { label: "United States", value: "US" },
        { label: "Mexico", value: "MX" },
        { label: "Canada", value: "CA" },
      ],
    },
    availability: "live",
  },
  {
    id: "company_state",
    label: "Company state / region",
    group: "Company location",
    apiParam: "company_state",
    input: { type: "text", placeholder: "e.g. Texas" },
    availability: "live",
  },

  // ── Size & financials ──────────────────────────────────────────────────
  {
    id: "company_size",
    label: "Company size",
    group: "Size & financials",
    apiParam: "employee_band",
    input: {
      type: "multi-select",
      options: [
        { label: "1–10", value: "1-10" },
        { label: "11–50", value: "11-50" },
        { label: "51–200", value: "51-200" },
        { label: "201–500", value: "201-500" },
        { label: "501–1000", value: "501-1000" },
        { label: "1000+", value: "1000+" },
      ],
    },
    availability: "live",
  },

  // ── Workforce ──────────────────────────────────────────────────────────
  {
    id: "workforce_headcount_min",
    label: "Minimum headcount",
    group: "Workforce",
    apiParam: "headcount_min",
    input: { type: "range", min: 1, max: 10000, step: 1, unit: "employees" },
    availability: "preview",
  },

  // ── Technologies ──────────────────────────────────────────────────────
  {
    id: "tech_stack",
    label: "Technologies used",
    group: "Technologies",
    apiParam: "tech_stack",
    input: {
      type: "multi-select",
      searchable: true,
      options: [
        { label: "Salesforce / CRM", value: "salesforce" },
        { label: "HubSpot", value: "hubspot" },
        { label: "SAP", value: "sap" },
        { label: "Oracle", value: "oracle" },
        { label: "AWS", value: "aws" },
        { label: "Azure", value: "azure" },
        { label: "GCP", value: "gcp" },
        { label: "Jira / Atlassian", value: "jira" },
        { label: "ServiceNow", value: "servicenow" },
        { label: "Workday", value: "workday" },
      ],
    },
    availability: "preview",
  },

  // ── Job postings ───────────────────────────────────────────────────────
  {
    id: "open_role_title",
    label: "Open position title",
    group: "Job postings",
    apiParam: "open_role_title",
    input: { type: "text", placeholder: "e.g. Engineer" },
    availability: "preview",
  },
  {
    id: "job_posting_date",
    label: "Job posting date",
    group: "Job postings",
    apiParam: "job_posting_days",
    input: {
      type: "multi-select",
      options: [
        { label: "Last 7 days", value: "7" },
        { label: "Last 30 days", value: "30" },
        { label: "Last 90 days", value: "90" },
      ],
    },
    availability: "preview",
  },

  // ── Data quality & freshness ───────────────────────────────────────────
  {
    id: "data_quality_min",
    label: "Minimum quality score",
    group: "Data quality & freshness",
    apiParam: "quality_min",
    input: {
      type: "range",
      min: 0,
      max: 100,
      step: 5,
      unit: "%",
      formatLabel: (v) => `${v}%`,
    },
    availability: "preview",
  },
  {
    id: "last_enriched_days",
    label: "Last enriched",
    group: "Data quality & freshness",
    apiParam: "enriched_within_days",
    input: {
      type: "multi-select",
      options: [
        { label: "Last 7 days", value: "7" },
        { label: "Last 30 days", value: "30" },
        { label: "Last 90 days", value: "90" },
        { label: "Last 6 months", value: "180" },
      ],
    },
    availability: "preview",
  },
]

/** All unique group names in display order */
export const PEOPLE_FILTER_GROUPS = [
  "Quick access",
  "Exclusions & lists",
  "Contact availability",
  "Job title & experience",
  "Location",
  "Profile",
  "Company information",
  "Company location",
  "Size & financials",
  "Workforce",
  "Technologies",
  "Job postings",
  "Data quality & freshness",
] as const
