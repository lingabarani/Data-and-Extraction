/**
 * Complete Company filter catalog — C03 / C06 / C07 PNG spec.
 * All 13 filter groups, all individual fields.
 */

import type { FilterDefinition } from "./filter-types"

export const COMPANY_FILTER_CATALOG: FilterDefinition[] = [
  // ── Quick access ───────────────────────────────────────────────────────
  {
    id: "quick_has_website",
    label: "Has website",
    group: "Quick access",
    apiParam: "has_website",
    input: { type: "boolean", label: "Has verified website" },
    availability: "live",
  },
  {
    id: "quick_has_email",
    label: "Has email contact",
    group: "Quick access",
    apiParam: "has_email",
    input: { type: "boolean", label: "Has email contact" },
    availability: "live",
  },
  {
    id: "quick_published",
    label: "Published only",
    group: "Quick access",
    apiParam: "publication_state",
    input: { type: "boolean", label: "Published records only" },
    availability: "live",
  },

  // ── Company information ────────────────────────────────────────────────
  {
    id: "industry",
    label: "Industry",
    group: "Company information",
    apiParam: "industry",
    input: {
      type: "multi-select",
      searchable: true,
      options: [
        { label: "Healthcare & life sciences", value: "healthcare" },
        { label: "Medical equipment", value: "medical_equipment" },
        { label: "Medical devices", value: "medical_devices" },
        { label: "Diagnostics", value: "diagnostics" },
        { label: "Medical supplies", value: "medical_supplies" },
        { label: "Biotechnology", value: "biotech" },
        { label: "Laboratory equipment", value: "lab_equipment" },
        { label: "Technology", value: "technology" },
        { label: "Industrial automation", value: "industrial_automation" },
        { label: "Financial services", value: "finance" },
        { label: "Manufacturing", value: "manufacturing" },
        { label: "Retail", value: "retail" },
        { label: "Energy", value: "energy" },
        { label: "Education", value: "education" },
        { label: "Government", value: "government" },
        { label: "Healthcare technology", value: "health_tech" },
      ],
    },
    availability: "live",
  },
  {
    id: "company_type",
    label: "Company type",
    group: "Company information",
    apiParam: "company_type",
    input: {
      type: "multi-select",
      options: [
        { label: "Manufacturer", value: "manufacturer" },
        { label: "Distributor", value: "distributor" },
        { label: "Service provider", value: "service" },
        { label: "Non-profit", value: "nonprofit" },
        { label: "Government entity", value: "government" },
      ],
    },
    availability: "live",
  },
  {
    id: "company_name",
    label: "Company name",
    group: "Company information",
    apiParam: "company_name",
    input: { type: "text", placeholder: "Company name or domain" },
    availability: "live",
  },
  {
    id: "domain",
    label: "Domain",
    group: "Company information",
    apiParam: "domain",
    input: { type: "text", placeholder: "e.g. company.com" },
    availability: "live",
  },
  {
    id: "ein",
    label: "EIN (US tax ID)",
    group: "Company information",
    apiParam: "ein",
    input: {
      type: "identifier",
      pattern: /^\d{2}-\d{7}$/,
      placeholder: "XX-XXXXXXX",
      hint: "9-digit employer identification number",
    },
    availability: "live",
  },

  // ── Industry & taxonomy ────────────────────────────────────────────────
  {
    id: "naics_code",
    label: "NAICS code",
    group: "Industry & taxonomy",
    apiParam: "naics_code",
    input: { type: "text", placeholder: "e.g. 3391" },
    availability: "preview",
  },
  {
    id: "sic_code",
    label: "SIC code",
    group: "Industry & taxonomy",
    apiParam: "sic_code",
    input: { type: "text", placeholder: "e.g. 5047" },
    availability: "preview",
  },

  // ── Location ───────────────────────────────────────────────────────────
  {
    id: "country",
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
    id: "state_region",
    label: "State / region",
    group: "Location",
    apiParam: "state",
    input: { type: "text", placeholder: "e.g. Texas" },
    availability: "live",
  },
  {
    id: "city",
    label: "City",
    group: "Location",
    apiParam: "city",
    input: { type: "text", placeholder: "e.g. Austin" },
    availability: "preview",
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
  {
    id: "revenue_per_year",
    label: "Revenue / year",
    group: "Size & financials",
    apiParam: "revenue_band",
    input: {
      type: "multi-select",
      options: [
        { label: "< $1M", value: "0-1M" },
        { label: "$1M – $25M", value: "1M-25M" },
        { label: "$25M – $100M", value: "25M-100M" },
        { label: "$100M – $500M", value: "100M-500M" },
        { label: "$500M – $1B", value: "500M-1B" },
        { label: "> $1B", value: "1B+" },
      ],
    },
    availability: "preview",
  },
  {
    id: "size_growth_6m",
    label: "Size growth (6m)",
    group: "Size & financials",
    apiParam: "growth_band_6m",
    input: {
      type: "multi-select",
      options: [
        { label: "Declining", value: "declining" },
        { label: "Flat (0–5%)", value: "0-5" },
        { label: "Growing 5–25%", value: "5-25" },
        { label: "Fast growth 25%+", value: "25+" },
      ],
    },
    availability: "preview",
  },

  // ── Workforce headcount ────────────────────────────────────────────────
  {
    id: "engineering_headcount",
    label: "Engineering headcount",
    group: "Workforce headcount",
    apiParam: "engineering_headcount_band",
    input: {
      type: "multi-select",
      options: [
        { label: "1–10", value: "1-10" },
        { label: "10–50", value: "10-50" },
        { label: "50–200", value: "50-200" },
        { label: "200+", value: "200+" },
      ],
    },
    availability: "preview",
  },
  {
    id: "sales_headcount",
    label: "Sales headcount",
    group: "Workforce headcount",
    apiParam: "sales_headcount_band",
    input: {
      type: "multi-select",
      options: [
        { label: "1–10", value: "1-10" },
        { label: "5–30", value: "5-30" },
        { label: "30–100", value: "30-100" },
        { label: "100+", value: "100+" },
      ],
    },
    availability: "preview",
  },

  // ── Workforce growth ───────────────────────────────────────────────────
  {
    id: "workforce_growth_6m",
    label: "Overall workforce growth (6m)",
    group: "Workforce growth",
    apiParam: "workforce_growth_6m",
    input: {
      type: "multi-select",
      options: [
        { label: "Declining", value: "declining" },
        { label: "Stable (< 5%)", value: "stable" },
        { label: "Growing 5–25%", value: "growing" },
        { label: "Rapidly growing 25%+", value: "rapid" },
      ],
    },
    availability: "preview",
  },

  // ── Technologies ──────────────────────────────────────────────────────
  {
    id: "company_technologies",
    label: "Company technologies",
    group: "Technologies",
    apiParam: "tech_stack",
    input: {
      type: "multi-select",
      searchable: true,
      options: [
        { label: "Salesforce / CRM", value: "salesforce" },
        { label: "SAP ERP", value: "sap" },
        { label: "Oracle", value: "oracle" },
        { label: "Microsoft 365", value: "microsoft365" },
        { label: "AWS", value: "aws" },
        { label: "Azure", value: "azure" },
        { label: "GCP", value: "gcp" },
        { label: "HubSpot", value: "hubspot" },
        { label: "Workday", value: "workday" },
        { label: "ServiceNow", value: "servicenow" },
        { label: "ERP", value: "erp" },
        { label: "CRM", value: "crm" },
      ],
    },
    availability: "preview",
  },
  {
    id: "tech_recently_detected",
    label: "Recently detected",
    group: "Technologies",
    apiParam: "tech_detected_days",
    input: {
      type: "multi-select",
      options: [
        { label: "Last 30 days", value: "30" },
        { label: "Last 6 months", value: "180" },
        { label: "Last 12 months", value: "365" },
      ],
    },
    availability: "preview",
  },
  {
    id: "tech_anniversary",
    label: "Technology anniversary",
    group: "Technologies",
    apiParam: "tech_anniversary_days",
    input: {
      type: "multi-select",
      options: [
        { label: "Next 30 days", value: "30" },
        { label: "Next 6 months", value: "180" },
      ],
    },
    availability: "preview",
  },

  // ── Job postings ───────────────────────────────────────────────────────
  {
    id: "open_position_title",
    label: "Open position title",
    group: "Job postings",
    apiParam: "job_title_keyword",
    input: { type: "text", placeholder: "e.g. Engineer" },
    availability: "preview",
  },
  {
    id: "job_posting_date",
    label: "Job posting date",
    group: "Job postings",
    apiParam: "job_posted_days",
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

  // ── Contact availability ───────────────────────────────────────────────
  {
    id: "contact_availability",
    label: "Contact availability",
    group: "Contact availability",
    apiParam: "contact_available",
    input: {
      type: "multi-select",
      options: [
        { label: "Has verified contacts", value: "verified" },
        { label: "Contacts available", value: "available" },
        { label: "No contacts", value: "none" },
      ],
    },
    availability: "live",
  },

  // ── Business status ────────────────────────────────────────────────────
  {
    id: "business_status",
    label: "Business status",
    group: "Business status",
    apiParam: "business_status",
    input: {
      type: "multi-select",
      options: [
        { label: "Active", value: "active" },
        { label: "Inactive", value: "inactive" },
        { label: "Acquired", value: "acquired" },
        { label: "Defunct", value: "defunct" },
      ],
    },
    availability: "preview",
  },
  {
    id: "public_private",
    label: "Public / Private",
    group: "Business status",
    apiParam: "is_public",
    input: {
      type: "multi-select",
      options: [
        { label: "Public", value: "true" },
        { label: "Private", value: "false" },
      ],
    },
    availability: "preview",
  },

  // ── Exclusions & lists ─────────────────────────────────────────────────
  {
    id: "exclude_company_list_ids",
    label: "Exclude companies in lists",
    group: "Exclusions & lists",
    apiParam: "exclude_list_ids",
    input: { type: "include-exclude", options: [], searchable: true },
    availability: "blocked_api",
    hint: "Requires Lists API",
  },
  {
    id: "include_company_list_ids",
    label: "Include companies in lists",
    group: "Exclusions & lists",
    apiParam: "include_list_ids",
    input: { type: "include-exclude", options: [], searchable: true },
    availability: "blocked_api",
    hint: "Requires Lists API",
  },

  // ── Data quality & freshness ───────────────────────────────────────────
  {
    id: "completeness_min",
    label: "Minimum completeness",
    group: "Data quality & freshness",
    apiParam: "completeness_min",
    input: {
      type: "range",
      min: 0,
      max: 100,
      step: 5,
      unit: "%",
      formatLabel: (v) => `${v}%`,
    },
    availability: "live",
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
  {
    id: "data_source",
    label: "Data source",
    group: "Data quality & freshness",
    apiParam: "source",
    input: {
      type: "multi-select",
      options: [
        { label: "Google Maps", value: "GOOGLE_MAPS" },
        { label: "OpenStreetMap", value: "OPENSTREETMAP" },
        { label: "Federal APIs", value: "FEDERAL" },
        { label: "SearXNG", value: "SEARXNG" },
        { label: "DENUE Mexico", value: "DENUE" },
      ],
    },
    availability: "live",
  },
]

export const COMPANY_FILTER_GROUPS = [
  "Quick access",
  "Company information",
  "Industry & taxonomy",
  "Location",
  "Size & financials",
  "Workforce headcount",
  "Workforce growth",
  "Technologies",
  "Job postings",
  "Contact availability",
  "Business status",
  "Exclusions & lists",
  "Data quality & freshness",
] as const
