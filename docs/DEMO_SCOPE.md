# Demonstration Scope

## Purpose

ServeHub is a synthetic, industry-neutral capability demonstration by L2 Signals Services. It demonstrates marketplace patterns; it is not a production MVP or a statement about a confidential prospective client's business.

## Included in the planned demo

- Public discovery across configurable sample service categories.
- Synthetic customer, provider, and administrator demo roles.
- Service listing and provider discovery.
- Booking requests with validated lifecycle transitions.
- Provider accept/reject and completion actions.
- Simulated checkout with customer-paid and provider-deducted service fee models.
- Immutable transaction snapshots and transaction history.
- Record-derived customer, provider, and administrator dashboards.
- Dismissible role-specific orientation.
- Role-filtered in-browser activity notifications generated from booking, checkout, service, review, and synthetic provider-review events.
- Customer booking detail with a chronological activity timeline.
- Administrator controls for pending, approved, and rejected synthetic provider review states.
- Administrator booking search across identifiers/participants/services and booking lifecycle status filters.
- Client-facing capability overview linking the customer, provider, and administrator perspectives.
- Automatic, optional, role-specific step-by-step tours that persist between routes, highlight relevant workspace sections, and can be skipped or restarted.
- A simulated customer/provider signup with email-style fields, fake Google and Apple account choosers, and a personalized next-steps welcome page.
- Responsive web UI and installable app identity metadata.

## Explicitly not included

- Real payments, settlement, banking, or refunds.
- Production authentication, authorization, KYC, or identity verification.
- Real Google/Apple OAuth, password storage, account creation, or email delivery.
- Collection of sensitive customer data.
- Cross-device synchronization or multi-user backend persistence.
- Production compliance certifications or client business integrations.
- Claims that mock verification or sample provider records reflect real-world checks.

All simulated financial actions will be labelled in the UI. Demo data and role selection must remain clear to stakeholders.

## Current phase status

The foundation, local hero/category WebP photography, typed synthetic data, mock-role selection, public marketplace search/category/service/provider routes, and customer/provider/admin workspaces are implemented. The browser demo supports booking requests, validated provider status transitions, simulated checkout, service-charge snapshots, transaction history, reviews, provider listing management, provider availability, category activation, synthetic account suspension and provider review, role-filtered activity notifications, customer booking timelines, persistent role-specific walkthroughs, a public `/guide` demo walkthrough with sample-data reset, a simulated signup and personalized next-steps welcome, and record-derived metrics. Scoped lint, typecheck, 41 unit/integration tests, the production build, and representative HTTP smoke checks pass. Browser/mobile accessibility QA and final deployment preparation remain incomplete.
