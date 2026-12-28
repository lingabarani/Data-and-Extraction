# DataExtraction Frontend — API Capability Matrix

**Last updated:** 2026-12-28  
**Contract discovery method:**  
- `SOURCE_CODE_DISCOVERED` = endpoint found in backend Python router source file  
- `RUNTIME_VERIFIED` = confirmed working via actual HTTP call in development environment  
- `BLOCKED_API` = no matching endpoint found in any backend router file  
- `FRONTEND_PREVIEW` = UI built; preview fixtures used; explicit PreviewDataBanner shown  

> No screen is marked RUNTIME_VERIFIED in this audit. TypeScript passing ≠ working API.

---

## Customer Portal

| Screen | Route | Status | Backend file | Endpoint | Missing contract |
|---|---|---|---|---|---|
| C01 Overview | `/dashboard` | SOURCE_CODE_DISCOVERED | `stats_router.py` | `GET /api/stats/workspace` | `GET /api/stats/recent` (activity feed) |
| C02 People search | `/discover?mode=people` | SOURCE_CODE_DISCOVERED | `leads_router.py`, `prospecting_router.py` | `GET /api/leads?table=people`, `POST /api/prospecting/*` | Full filter param mapping to prospecting_router |
| C03 Company search | `/discover?mode=companies` | SOURCE_CODE_DISCOVERED | `leads_router.py`, `search_router.py` | `GET /api/leads`, `GET /api/search/organizations` | — |
| C04 AI search | `/discover?mode=ai` | SOURCE_CODE_DISCOVERED | `discovery_router.py` | `POST /api/v1/discovery/search` (SSE) | — |
| C05 People filters | `/discover?mode=people&filters=open` | SOURCE_CODE_DISCOVERED | `prospecting_router.py` | Same as C02 | Filter parameter contracts for all 14 filter groups |
| C06 Company workforce filters | `/discover?mode=companies&filters=open` | SOURCE_CODE_DISCOVERED | `prospecting_router.py` | Same as C03 | Filter parameter contracts for Size & financials, Workforce headcount |
| C07 Tech/job filters | `/discover?mode=companies&filters=tech` | SOURCE_CODE_DISCOVERED | `prospecting_router.py` | Same as C03 | Technologies and Job postings filter params |
| C08 Company profile | `/company/[id]` | SOURCE_CODE_DISCOVERED | `leads_router.py`, `places_router.py` | `GET /api/leads/{id}`, `GET /api/places/{id}` | Evidence tab, History tab |
| C09 Person profile | `/person/[id]` | SOURCE_CODE_DISCOVERED | `leads_router.py` | `GET /api/leads/{id}` | Contact reveal endpoint `POST /api/leads/{id}/reveal` |
| C10 Lists | `/lists` | BLOCKED_API | — | — | `GET /api/lists`, `POST /api/lists`, `DELETE /api/lists/{id}` |
| C11 List detail | `/lists/[id]` | BLOCKED_API | — | — | `GET /api/lists/{id}`, `GET /api/lists/{id}/members`, `POST /api/lists/{id}/members`, `DELETE /api/lists/{id}/members/{memberId}` |
| C12 Saved searches | `/saved-searches` | BLOCKED_API | — | — | `GET /api/saved-searches`, `POST /api/saved-searches`, `DELETE /api/saved-searches/{id}`, `POST /api/saved-searches/{id}/run` |
| C13 Personas | `/personas` | BLOCKED_API | — | — | `GET /api/personas`, `POST /api/personas`, `PUT /api/personas/{id}`, `DELETE /api/personas/{id}`, `POST /api/personas/{id}/apply` |
| C14 Monitored searches | `/monitored-searches` | BLOCKED_API | — | — | `GET /api/monitored-searches`, `POST /api/monitored-searches`, `PATCH /api/monitored-searches/{id}/pause`, `GET /api/monitored-searches/{id}/runs` |
| C15 Enrichment jobs | `/enrichment` | SOURCE_CODE_DISCOVERED | `enrichment_router.py` | `GET /api/enrichment/email/jobs`, `POST /api/enrichment/email/jobs` | — |
| C16 Exports | `/export` | SOURCE_CODE_DISCOVERED | `export_router.py` | `GET /api/export/*`, streaming CSV | Column set API, eligibility API |
| C17 Workspace settings | `/settings` | SOURCE_CODE_DISCOVERED (partial) | `stats_router.py` | `GET /api/stats` partial | `GET /api/workspace`, `PATCH /api/workspace` with validated Pydantic body |
| C18 Login | `/login` | SOURCE_CODE_DISCOVERED | `auth_router.py` | `POST /auth/login`, `GET /auth/me`, `POST /auth/logout`; `user.is_admin` role display | SSO and password-recovery endpoints; live browser session verification |

---

## Admin Portal

| Screen | Route | Status | Backend file | Endpoint | Missing contract |
|---|---|---|---|---|---|
| A01 Operations dashboard | `/` | SOURCE_CODE_DISCOVERED | `orchestration_router.py`, `stats_router.py` | `GET /api/orchestration/status`, `GET /api/stats/workspace` | `GET /api/stats/runtime-health` (Temporal/PostgreSQL/MinIO/Ollama/SearXNG health objects) |
| A02 Pipeline control | `/pipeline` | SOURCE_CODE_DISCOVERED | `orchestration_router.py` | `GET /api/orchestration/status`, SSE `/api/orchestration/stream` | `GET /api/orchestration/runs`, `GET /api/orchestration/runs/{id}/dependencies` |
| A03 Source management | `/sources` | BLOCKED_API | — | — | `GET /api/admin/sources`, `PATCH /api/admin/sources/{id}/state`, `POST /api/admin/sources/{id}/sync` |
| A04 Collection management | `/collections` | BLOCKED_API | — | — | `GET /api/admin/collections`, `POST /api/admin/collections/validate-scope`, `POST /api/admin/collections`, `GET /api/admin/collections/{id}` |
| A05 Raw evidence explorer | `/evidence` | BLOCKED_API | — | — | `GET /api/admin/evidence?source=&country=&state=`, `GET /api/admin/evidence/{obs_id}`, `GET /api/admin/evidence/{obs_id}/lineage` |
| A06 Company explorer | `/company-explorer` | SOURCE_CODE_DISCOVERED | `leads_router.py` | `GET /api/leads?table=master_organizations` | `GET /api/admin/explorer/companies` with operational filters (source, publication state, confidence) |
| A07 People explorer | `/people-explorer` | SOURCE_CODE_DISCOVERED | `leads_router.py` | `GET /api/leads?table=people` | Same operational filter params as A06 |
| A08 Website intelligence | `/website-intel` | SOURCE_CODE_DISCOVERED (partial) | `orchestration_router.py` | `GET /api/orchestration/telemetry` partial | `GET /api/admin/website-crawl/stats`, `GET /api/admin/website-crawl/runs` |
| A09 Taxonomy management | `/taxonomy` | BLOCKED_API | — | — | `GET /api/admin/taxonomy/nodes`, `GET /api/admin/taxonomy/nodes/{id}`, `GET /api/admin/taxonomy/mappings`, `POST /api/admin/taxonomy/revisions` |
| A10 Entity resolution | `/entity-resolution` | BLOCKED_API | — | — | `GET /api/admin/entity-resolution/stats`, `GET /api/admin/entity-resolution/candidates`, `POST /api/admin/entity-resolution/candidates/{id}/decision` |
| A11 Contact intelligence | `/contact-intel` | SOURCE_CODE_DISCOVERED | `enrichment_router.py` | `GET /api/enrichment/email/results`, `GET /api/enrichment/email/audit` | `GET /api/admin/contacts/verification-stats`, `GET /api/admin/contacts/policies` |
| A12 Quality & quarantine | `/quality` | SOURCE_CODE_DISCOVERED | `governance_router.py` | `GET /api/governance/stats`, `GET /api/governance/quarantine` | `GET /api/governance/quality-gates`, `POST /api/governance/quarantine/{id}/resolve` |
| A13 Master data | `/master-data` | BLOCKED_API | — | — | `GET /api/admin/master/records/{canonical_id}`, `GET /api/admin/master/records/{id}/fields`, `GET /api/admin/master/records/{id}/lineage` |
| A14 Freshness | `/freshness` | BLOCKED_API | — | — | `GET /api/admin/freshness/stats`, `GET /api/admin/freshness/queue`, `GET /api/admin/freshness/age-distribution` |
| A15 Search projection | `/search-projection` | SOURCE_CODE_DISCOVERED (partial) | `orchestration_router.py` | `GET /api/orchestration/status` partial | `GET /api/admin/search-projection/stats`, `GET /api/admin/search-projection/jobs` |
| A16 Temporal workflows | `/workflows` | SOURCE_CODE_DISCOVERED | `orchestration_router.py` | `GET /api/orchestration/status`, `GET /api/orchestration/telemetry` | Workflow execution history list with filter by queue/type/status |
| A17 Concurrent batches | `/batches` | SOURCE_CODE_DISCOVERED | `orchestration_router.py` | `GET /api/orchestration/telemetry` | Timeline data with per-batch start/end timestamps for Gantt rendering |
| A18 Worker pools | `/workers` | SOURCE_CODE_DISCOVERED | `orchestration_router.py` | `GET /api/orchestration/telemetry` | Per-worker heartbeat data |
| A19 DLQ & recovery | `/dlq` | SOURCE_CODE_DISCOVERED | `dlq_router.py` | `GET /api/dlq`, `POST /api/dlq/replay`, `POST /api/dlq/discard` | `GET /api/dlq/failure-distribution` for bar chart |
| A20 AI model management | `/ai-models` | SOURCE_CODE_DISCOVERED | `ai_router.py`, `llm_router.py` | `GET /api/ai/providers/status` | `GET /api/ai/models`, `GET /api/ai/inference-latency` |
| A21 Database monitoring | `/db-monitoring` | SOURCE_CODE_DISCOVERED | `stats_router.py` | `GET /api/stats/db` | `GET /api/admin/db/instances`, `GET /api/admin/db/storage`, `GET /api/admin/db/backup-status` |
| A22 Infrastructure | `/infra` | SOURCE_CODE_DISCOVERED (partial) | `orchestration_router.py` | `GET /api/orchestration/temporal-health` | `GET /api/admin/infra/hosts`, `GET /api/admin/infra/services` |
| A23 AWS integration | `/aws` | BLOCKED_API | — | — | `GET /api/admin/aws/status`, `GET /api/admin/aws/transfers`, `GET /api/admin/aws/boundary-health` |
| A24 Users & tenants | `/users` | SOURCE_CODE_DISCOVERED (partial) | `auth_router.py` | `GET /auth/me` | `GET /api/admin/users`, `POST /api/admin/users/invite`, `PATCH /api/admin/users/{id}/role` |
| A25 Usage management | `/usage` | SOURCE_CODE_DISCOVERED (partial) | `stats_router.py` | `GET /api/stats/workspace` | `GET /api/admin/usage/workspaces`, `GET /api/admin/usage/trend` |
| A26 Security management | `/security` | SOURCE_CODE_DISCOVERED (partial) | `secrets_router.py` | `GET /api/admin/secrets` partial | `GET /api/admin/security/stats`, `GET /api/admin/security/policies`, `GET /api/admin/security/events` |
| A27 Compliance & governance | `/compliance` | SOURCE_CODE_DISCOVERED | `compliance_router.py` | `GET /api/compliance/status`, `GET /api/compliance/audit-logs` | `GET /api/compliance/policies`, `GET /api/compliance/upcoming-reviews` |
| A28 Audit logs | `/audit-logs` | SOURCE_CODE_DISCOVERED | `compliance_router.py` | `GET /api/compliance/audit-logs` | Filter by actor/action/decision/date-range |
| A29 Reports | `/reports` | BLOCKED_API | — | — | `GET /api/admin/reports`, `POST /api/admin/reports/generate`, `GET /api/admin/reports/{id}/download` |
| A30 System settings | `/settings` | BUILD_VERIFIED (read-only production state) | `stats_router.py`, `ai_router.py` | `GET /api/workspace`, `GET /api/settings/api-keys`, `GET /api/settings/integrations` | Durable workspace update and integration configuration; `/api/settings/api-keys` create/delete currently return 501; live browser verification |

---

## Summary

| Status | Count |
|---|---|
| SOURCE_CODE_DISCOVERED | 29 |
| BLOCKED_API | 19 |
| RUNTIME_VERIFIED | 0 |
| **Total** | **48** |

## BLOCKED_API Contract Templates

For each BLOCKED_API screen, the backend agent should implement these contracts.

### C10 Lists
```
GET  /api/lists                        → { items: List[], total: number }
POST /api/lists                        { name, entity_type, description? } → List
GET  /api/lists/{id}                   → ListDetail
GET  /api/lists/{id}/members           → { items: Member[], total: number }
POST /api/lists/{id}/members           { ids: string[], source: string } → { added: number }
DELETE /api/lists/{id}/members/{memberId}
DELETE /api/lists/{id}
```

### C12 Saved searches
```
GET  /api/saved-searches               → { items: SavedSearch[], total }
POST /api/saved-searches               { name, entity_type, filters: FilterCriteria } → SavedSearch
POST /api/saved-searches/{id}/run      → { run_id, results_count, redirect_url }
DELETE /api/saved-searches/{id}
```

### C13 Personas
```
GET  /api/personas                     → Persona[]
POST /api/personas                     { name, entity_type, criteria: FilterCriteria } → Persona
PUT  /api/personas/{id}
POST /api/personas/{id}/apply          → { applied_count, redirect_url }
DELETE /api/personas/{id}
```

### C14 Monitored searches
```
GET  /api/monitored-searches           → { items: Monitor[], configured_count, new_matches_7d, changed_7d, next_run }
POST /api/monitored-searches           { saved_search_id, frequency }
PATCH /api/monitored-searches/{id}     { status: 'active'|'paused' }
```

### A03 Source management
```
GET  /api/admin/sources                → { items: Source[], total }
       Source: { id, connector, type, geography, data_rights, rate_limit, last_sync, state }
       state: 'enabled'|'restricted'|'disabled'
PATCH /api/admin/sources/{id}          { state }
POST  /api/admin/sources/{id}/sync
```

### A04 Collection management
```
POST /api/admin/collections/validate-scope  { source, country, state_region, industry, max_records, batch_size }
     → { scope_id, estimated_batches, source_eligibility, deduplication, concurrent_workers }
POST /api/admin/collections            { scope_id, execution_mode, rate_policy }
GET  /api/admin/collections            → { items: CollectionJob[], total }
```

### A05 Raw evidence
```
GET  /api/admin/evidence               ?source=&country=&state=&obs_id=
     → { items: Observation[], total }
     Observation: { obs_id, artifact_ref, source, canonical_ref, collected_at, version, state }
     state: 'valid'|'redacted'|'review'
GET  /api/admin/evidence/{obs_id}      → { ...Observation, preview_json: object (redacted), rights }
GET  /api/admin/evidence/{obs_id}/lineage
```

### A09 Taxonomy management
```
GET  /api/admin/taxonomy/nodes         → tree structure
GET  /api/admin/taxonomy/nodes/{id}    → { node_id, category, parent, version, mapping_method, status, aliases, ai_mapping }
GET  /api/admin/taxonomy/mappings      ?country=&method=&confidence=
     → { items: Mapping[], total }
POST /api/admin/taxonomy/revisions     { node_id, proposed_changes }
```

### A10 Entity resolution
```
GET  /api/admin/entity-resolution/stats  → { canonical_clusters, candidate_pairs, auto_matched_pct, manual_review_count }
GET  /api/admin/entity-resolution/candidates  ?confidence=&decision=&state=
     → { items: Cluster[], total }
     Cluster: { cluster_id, canonical_entity, candidates_count, match_probability, decision, status }
GET  /api/admin/entity-resolution/candidates/{id}  → { record_a, record_b, match_features }
POST /api/admin/entity-resolution/candidates/{id}/decision  { decision: 'match'|'split', reason? }
```

### A13 Master data
```
GET  /api/admin/master/records/{canonical_id}  → { canonical_id, version, snapshot, identity_confidence, source_count, published_at, completeness_pct, publication_lineage }
GET  /api/admin/master/records/{id}/fields     → { items: FieldClaim[] }
     FieldClaim: { field, canonical_value, origin, observed, confidence, eligibility: 'publishable'|'restricted' }
GET  /api/admin/master/records/{id}/lineage
```

### A14 Freshness
```
GET  /api/admin/freshness/stats         → { fresh_records, stale_records, due_for_refresh_24h, changed_7d }
GET  /api/admin/freshness/age-distribution  → { buckets: [{ label, count }] }
GET  /api/admin/freshness/queue         ?priority=&country=&freshness=
     → { items: RefreshItem[], total }
     RefreshItem: { entity, last_verified, next_review, change_events, priority, status }
```

### A23 AWS integration
```
GET  /api/admin/aws/status              → { artifact_transfers_7d, pending_transfer, published_receipts, sync_lag }
GET  /api/admin/aws/boundary-health    → { s3, rds_postgresql, kms_iam, cloudwatch, vpn }
GET  /api/admin/aws/transfers          ?target=&status=&receipt=
     → { items: TransferReceipt[], total }
     TransferReceipt: { receipt_id, artifact_dataset, target, checksum, received_at, status }
```

### A29 Reports
```
GET  /api/admin/reports                 → { items: Report[], total }
     Report: { id, name, scope, last_generated, format, status }
POST /api/admin/reports/generate        { report_type, scope, date_range }
     → { report_id, estimated_ready_at }
GET  /api/admin/reports/{id}/download   → file stream
```


---

## Frontend route delivery status (2026-12-28)

Routes now exist for every navigation target. Route existence is not runtime verification.

| Portal | Implemented routes | Behavior |
|---|---|---|
| Customer | `/discover`, `/person/[id]`, `/enrichment`, `/lists`, `/lists/[id]`, `/saved-searches`, `/personas`, `/monitored-searches`, `/settings` | `/discover` renders the existing prospecting workspace; `/person/[id]` renders the existing lead profile; the remaining routes render an explicit `ModuleStatusPage` with the required contract and no fabricated data |
| Admin | `/sources`, `/collections`, `/evidence`, `/company-explorer`, `/people-explorer`, `/website-intel`, `/taxonomy`, `/entity-resolution`, `/contact-intel`, `/quality`, `/master-data`, `/freshness`, `/search-projection`, `/workflows`, `/batches`, `/workers`, `/dlq`, `/ai-models`, `/db-monitoring`, `/infra`, `/aws`, `/users`, `/usage`, `/security`, `/compliance`, `/audit-logs`, `/reports` | Explicit contract/blocked states using the shared `ModuleStatusPage`; no fake metrics or records |

**Classification:** `FRONTEND_UI_PARTIAL` · `FRONTEND_CONTRACT_READY_WITH_BLOCKERS` · not `INTEGRATED_AND_VERIFIED`.
