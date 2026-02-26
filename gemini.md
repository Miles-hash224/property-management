# Project Constitution

## Data Schemas

### 1. `LeadInputPayload` (From Website Form -> System)
```json
{
  "first_name": "string",
  "last_name": "string",
  "email": "string",
  "phone": "string",
  "property_address": "string",
  "source": "string",
  "timestamp": "ISO8601 DateTime"
}
```

### 2. `LeadNotificationPayload` (System -> Slack/Email)
```json
{
  "lead_id": "string",
  "full_name": "string",
  "contact_info": {
    "email": "string",
    "phone": "string"
  },
  "property_address": "string",
  "crm_link": "string",
  "received_at": "ISO8601 DateTime",
  "assigned_to": "string"
}
```

## Behavioral Rules
*   **Speed-to-Lead:** System must process and trigger initial outreach/notifications within 5 minutes of form submission.
*   **Contact Limits (Max Attempts):** Outreach logic must never contact a lead more than twice without a response. Outreach must pause automatically.
*   **Tone:** All customer-facing communications must be professional but approachable. Never aggressive or salesy.
*   **Source of Truth:** The CRM is the undisputed source of truth. All data must be synced to and read from the CRM. No duplicate databases.

## Architectural Invariants
*   **Layer 1 (Architecture):** All business logic changes must be documented in `architecture/` SOPs before modifying tools.
*   **Layer 2 (Navigation):** The system routes data and executes paths; it strictly calls tools.
*   **Layer 3 (Tools):** Tools must be deterministic Python scripts in `tools/`. They must use `.tmp/` for intermediate files.
*   **Data-First Rule:** Code is never written until the JSON Data Schema is defined and approved.
*   **Self-Annealing Loop:** Any failure must be analyzed, patched in `tools/`, verified, and the corresponding SOP in `architecture/` updated to prevent recurrence.
