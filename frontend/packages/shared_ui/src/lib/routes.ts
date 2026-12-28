/**
 * DataExtraction — Typed Route Constants
 * Single source of truth for all frontend routes in both portals.
 * Never hardcode path strings in components — import from here.
 */

// ─── Customer Portal ─────────────────────────────────────────────────────────
export const CUSTOMER_ROUTES = {
  root:               "/",
  login:              "/login",
  dashboard:          "/dashboard",
  discover:           "/discover",
  discoverPeople:     "/discover?mode=people",
  discoverCompanies:  "/discover?mode=companies",
  discoverAi:         "/discover?mode=ai",
  companyProfile:     (id: string) => `/company/${id}`,
  personProfile:      (id: string) => `/person/${id}`,
  lists:              "/lists",
  listDetail:         (id: string) => `/lists/${id}`,
  savedSearches:      "/saved-searches",
  personas:           "/personas",
  monitoredSearches:  "/monitored-searches",
  enrichment:         "/enrichment",
  export:             "/export",
  settings:           "/settings",
  // Legacy routes preserved for existing navigation
  leads:              "/leads",
  leadsDetail:        (id: string) => `/leads/${id}`,
  leadsMexico:        "/leads/mexico",
  companies:          "/companies",
  people:             "/people",
  search:             "/search",
  chat:               "/chat",
  chatAssistant:      "/chat/assistant",
  analytics:          "/analytics",
  placeDetail:        (id: string) => `/places/${id}`,
} as const;

// ─── Admin Portal ─────────────────────────────────────────────────────────────
export const ADMIN_ROUTES = {
  root:               "/",
  operationsDashboard: "/",
  pipelineControl:    "/pipeline",
  temporalWorkflows:  "/workflows",
  concurrentBatches:  "/batches",
  workerPools:        "/workers",
  dlqRecovery:        "/dlq",
  sourceManagement:   "/sources",
  collectionMgmt:     "/collections",
  rawEvidence:        "/evidence",
  websiteIntelligence:"/website-intel",
  companyExplorer:    "/company-explorer",
  peopleExplorer:     "/people-explorer",
  taxonomyMgmt:       "/taxonomy",
  entityResolution:   "/entity-resolution",
  contactIntelligence:"/contact-intel",
  qualityQuarantine:  "/quality",
  masterData:         "/master-data",
  freshness:          "/freshness",
  searchProjection:   "/search-projection",
  aiModelMgmt:        "/ai-models",
  databaseMonitoring: "/db-monitoring",
  infrastructure:     "/infra",
  awsIntegration:     "/aws",
  usersAndTenants:    "/users",
  usageManagement:    "/usage",
  securityMgmt:       "/security",
  complianceGovern:   "/compliance",
  auditLogs:          "/audit-logs",
  reports:            "/reports",
  systemSettings:     "/settings",
  // Existing legacy routes preserved
  orchestration:      "/orchestration",
  duplicates:         "/duplicates",
  mapExtraction:      "/map-extraction",
  autonomy:           "/autonomy",
  aiKeys:             "/settings/ai-keys",
} as const;
