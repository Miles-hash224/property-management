# Project Findings

## Research
*   (To be documented during API selection/research in Phase 1 & 2)

## Discoveries & Project Requirements

**1. North Star**
*   Convert website visitors into qualified leads by capturing property owner contact info and routing them to the sales team for follow-up.

**2. Integrations**
*   **CRM:** Required (e.g., HubSpot, GoHighLevel). *Note: Keys not yet available.*
*   **Email Service:** Required. *Note: Keys not yet available.*
*   **Website Form Provider:** Required to capture leads.
*   **Optional/Future:** Calendly (for bookings), SMS Service (for text follow-ups).

**3. Source of Truth**
*   The **CRM** is the single source of truth. Every lead from the website form lives here and drives all downstream actions.

**4. Delivery Payload**
*   **Internal:** New lead notifications delivered to the sales rep via Email and/or Slack immediately on form submission (with lead details pre-populated).
*   **External:** A confirmation email sent to the prospect automatically.

**5. Behavioral Rules**
*   **Speed-to-lead:** Follow up within 5 minutes of form submission.
*   **Contact Limits:** Never contact a lead more than twice without a response before pausing outreach.
*   **Tone:** Professional but approachable — not aggressive or salesy.

## Constraints
*   API keys for CRM, Email, and SMS are currently pending. Development of "Link" phase tools must act as mocks or wait until keys are provided.
