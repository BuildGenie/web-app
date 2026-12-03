# BuildGenie Labs — Enquiry to Client Playbook

Internal operating guide for handling enquiries from the public Project Advisor through conversion into a client account.

## 1. Public enquiry intake

When a visitor submits the Project Advisor form, the public website sends the contact details, selected service interest and recent advisor conversation to the workspace API.

The API:
- Creates a lead in the **New** stage.
- Stores the contact name, email, company, phone if provided, source, service interest and advisor context.
- Sends a branded acknowledgement email to the prospect when the email provider is configured. The lead is saved even if acknowledgement delivery fails.

The team should review new leads in **Operations → Lead pipeline**. Assign an owner and check the advisor conversation before deciding how to proceed.

## 2. Review and qualification invitation

Open the lead record and review:
- The prospect's stated problem and desired outcome.
- Service interest and the Project Advisor conversation.
- Contact details and whether the right decision-maker is involved.
- Any missing context that should be clarified before a meeting.

When ready, choose **Qualified**. The system opens an editable email draft. Staff must review and can change the recipient, subject and message before sending.

On send:
- The API appends a private, expiring booking link to the email.
- The lead moves from **New** to **Qualified** only after the email provider accepts the message.
- The invitation is recorded against the lead. Rejected or uncertain delivery is not treated as a successful qualification; check delivery before retrying.

Do not manually change a New lead to Qualified. Use the reviewed invitation action so the email and booking invitation remain connected to the lead.

## 3. Discovery booking and Google Calendar

The prospect opens the custom BuildGenie booking page from the invitation and selects a 30-minute slot.

Availability is calculated from:
- Busy intervals returned by the company's Google Calendar FreeBusy API.
- Existing bookings already recorded in the workspace.

The API checks availability again when the prospect reserves a slot, then creates the event on the configured company Google Calendar, invites the prospect and requests a Google Meet conference.

After the booking is created:
- The booking and invitation remain linked to the original lead.
- The lead automatically moves from **Qualified** to **Discovery**.
- A booking activity is recorded with the scheduled time.
- Staff can see the booking status and Google Meet link on the lead record.

If Google Calendar or Meet is still confirming the event, refresh the lead's booking status rather than creating a second invitation or booking.

## 4. Discovery

Hold the discovery conversation and record the outcome on the lead:
- Service interest and business need.
- Budget range and decision timeline.
- Stakeholders, constraints and decision criteria.
- Discovery notes, next action and follow-up date.

Only move the lead to **Proposal** when the discovery work is sufficiently complete. The system enforces the stage order; a Qualified lead cannot be moved manually to Discovery because booking is what advances it.

## 5. Proposal

Prepare and record the proposal summary, including:
- Understanding of the business and challenge.
- Desired outcomes and success measures.
- Recommended engagement, scope, deliverables and exclusions.
- Timeline, milestones and client responsibilities.
- Fee, payment schedule, assumptions and acceptance step.

Record the estimated value and any follow-up action on the lead. Once the proposal is presented and the opportunity moves into commercial discussion, advance it to **Negotiation**.

The current automated email composer covers the initial qualification and booking invitation. Proposal and negotiation communications remain staff-managed; stage movement does not silently send an email.

## 6. Negotiation and outcome

Use **Negotiation** while scope, timing, pricing or terms are being agreed.

When the prospect accepts the commercial terms, move the lead to **Won**. If the opportunity does not proceed, mark it **Lost** and record the reason in the lead notes. Use **Archived** for records that should leave the active pipeline.

The API enforces the sequence:
**New → Qualified → Discovery → Proposal → Negotiation → Won**

Lost and Archived are available as closing outcomes.

## 7. Convert a Won lead to a client

A Won lead can be converted from its lead detail page. Conversion creates:
- A client organisation using the lead's company and contact details.
- A client account in **Onboarding** status, linked back to the source lead.
- A conversion activity in the lead's history.

Conversion is idempotent: repeating the action for the same lead returns the existing client account rather than creating a duplicate.

Client portal invitations, engagement setup, commercial onboarding and kickoff remain subsequent onboarding steps. Creating the client account does not by itself mean delivery has started.

## 8. Commercial and kickoff checklist

Before delivery begins, confirm:
- Proposal and scope approved.
- Payment milestone received.
- Primary contact and decision-maker confirmed.
- Communication channel and meeting cadence agreed.
- Access, assets and source materials collected securely.
- Feedback owner and approval turnaround agreed.
- Baseline, milestones and reporting format documented.
- First working session scheduled.

Current published terms:
- One-off engagements: 70% to start and 30% before final handover.
- Growth subscriptions: three-month initial term, billed monthly in advance.
- Prepayment discounts: 5% for quarterly prepayment and 10% for annual prepayment.
- Advertising spend, paid tools, creator fees, incentives and other third-party costs are separate and approved before commitment.
- Acquisition targets are agreed from the starting baseline and channel economics; they are not unconditional guarantees.

Always confirm the current rate card and exact scope before sending a proposal.
