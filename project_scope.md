# SERVEHUB
## Product Requirements & Technical Specification

**Project owner:** L2 Signals Services  
**Product identity:** ServeHub  
**Product type:** Configurable B2B Services Marketplace  
**Project status:** Initial Development  
**Target demonstration date:** 23 December 2026  
**Document version:** 1.0

---

# 1. Product Overview

ServeHub is a demonstration of a configurable services marketplace inspired by the marketplace and transaction mechanics of platforms such as Airbnb and Uber.

The platform connects customers with service providers through a structured marketplace where users can discover services, submit booking requests, manage transactions and interact with providers.

The platform also demonstrates how an administrator can manage marketplace operations, configure service charges and monitor business performance.

The actual business domain of the prospective client is confidential and has not yet been disclosed. Therefore, ServeHub must remain industry-neutral and adaptable.

**Primary objective:** Demonstrate L2 Signals Services' ability to architect and engineer a functional, polished and adaptable marketplace platform.

This is a complimentary capability demonstration, not a production MVP or a commitment to deliver the client's eventual platform.

# 2. Product Objectives

The demonstration must prove the ability to build:

1. A searchable services marketplace.
2. Customer and provider account experiences.
3. Service listings and provider management.
4. Booking and request workflows.
5. Configurable service charges and commissions.
6. Simulated checkout and transaction records.
7. Administrative management and analytics.
8. A responsive, premium-quality interface.
9. A modular foundation adaptable to different business sectors.

# 3. User Roles

## 3.1 Customer

Customers should be able to:

- Browse available service categories.
- Search and filter service listings.
- View service details and provider profiles.
- Submit booking requests.
- Select dates and provide service requirements.
- View booking status.
- Complete simulated checkout.
- View booking and transaction history.
- Cancel eligible bookings.
- Submit reviews for completed bookings.

## 3.2 Service Provider

Providers should be able to:

- Access a provider dashboard.
- Manage their business profile.
- Create, edit and deactivate service listings.
- Define service descriptions and prices.
- Manage availability.
- Receive booking requests.
- Accept or reject requests.
- Update booking statuses.
- View completed bookings.
- Monitor simulated earnings.
- View transaction history.

## 3.3 Administrator

Administrators should be able to:

- View marketplace statistics.
- Manage customers and providers.
- Review provider listings.
- Manage service categories.
- Monitor booking activity.
- View transactions.
- Monitor platform revenue.
- Configure service charges.
- Review marketplace performance.
- Manage booking statuses where appropriate.

# 4. Core Modules

## 4.1 Public Marketplace

Routes:
- /
- /explore
- /categories
- /services/[id]
- /providers/[id]

Features:
- Premium landing page.
- Marketplace search.
- Category navigation.
- Featured services.
- Provider cards.
- Service detail pages.
- Provider profiles.
- Pricing visibility.
- Responsive layouts.

Categories must be configurable rather than hardcoded into business logic.

Initial demonstration categories:

- Automotive services.
- Home and maintenance.
- Professional services.
- Equipment rentals.
- Business support.
- Property services.

These are sample categories only.

## 4.2 Customer Workspace

Routes:
- /customer/dashboard
- /customer/bookings
- /customer/bookings/[id]
- /customer/transactions
- /customer/profile

Features:
- Customer overview.
- Active bookings.
- Booking history.
- Booking details.
- Transaction history.
- Profile management.

## 4.3 Provider Workspace

Routes:
- /provider/dashboard
- /provider/services
- /provider/services/new
- /provider/bookings
- /provider/earnings
- /provider/profile

Features:
- Provider overview.
- Listing management.
- Booking requests.
- Booking status management.
- Earnings overview.
- Transaction history.
- Availability management.

## 4.4 Administration Console

Routes:
- /admin/dashboard
- /admin/users
- /admin/providers
- /admin/categories
- /admin/bookings
- /admin/transactions
- /admin/settings

Features:
- Marketplace overview.
- Customer management.
- Provider management.
- Category management.
- Booking monitoring.
- Transaction monitoring.
- Platform revenue analytics.
- Configurable commission settings.

# 5. Booking Workflow

The primary demonstration must support a complete end-to-end transaction.

1. Customer opens the marketplace.
2. Customer searches for a service.
3. Customer selects a provider and listing.
4. Customer selects a service date and submits a booking request.
5. Provider receives the request.
6. Provider accepts or rejects the request.
7. Customer can proceed with simulated checkout after acceptance.
8. System calculates the service charge.
9. Customer confirms the simulated payment.
10. Booking and transaction records update.
11. Provider can mark the service as completed.
12. Customer can review the completed service.
13. Administrator can inspect the complete transaction.

Booking statuses:

- Pending
- Accepted
- Rejected
- Awaiting Payment
- Confirmed
- In Progress
- Completed
- Cancelled

Implement valid status transitions. Do not allow arbitrary status changes that contradict the workflow.

# 6. Service Charge Engine

The service charge engine is a central feature of this demonstration.

It must support:

- Percentage-based service charges.
- Fixed service charges.
- Configurable percentage rates.
- Configurable fee calculation methods.
- Transaction-level fee breakdowns.

Two calculation models must be supported.

## Model A: Customer-Paid Fee

Example:

Service price: ₦100,000  
Platform fee: 10% = ₦10,000  
Customer total: ₦110,000  
Provider receives: ₦100,000  
Platform revenue: ₦10,000

## Model B: Provider-Deducted Commission

Example:

Service price: ₦100,000  
Platform commission: 10% = ₦10,000  
Customer pays: ₦100,000  
Provider receives: ₦90,000  
Platform revenue: ₦10,000

The administrator should be able to configure which model is active and change the percentage or fixed fee.

The transaction record must preserve the fee configuration and calculation used at the time of checkout. Historical transactions must not change when administrators modify future fee settings.

All calculations must use integer monetary values in the smallest currency unit where practical, or another explicitly documented decimal-safe approach. Avoid floating-point rounding errors.

# 7. Demo Checkout and Transactions

Checkout is simulated.

The demonstration should display:

- Booking reference.
- Service price.
- Platform service charge.
- Total payable.
- Provider earnings.
- Transaction status.
- Transaction date.

Simulated transaction statuses:

- Pending
- Successful
- Failed
- Refunded

No real payment gateway, settlement or bank integration is required.

The UI must clearly indicate that payments are simulated.

# 8. Dashboard Analytics

## Administrator

Display:
- Total customers.
- Total providers.
- Total listings.
- Total bookings.
- Completed bookings.
- Pending bookings.
- Gross transaction volume.
- Platform service-charge revenue.
- Recent transactions.
- Booking activity chart.
- Revenue chart.

## Provider

Display:
- Total listings.
- Total bookings.
- Pending requests.
- Completed services.
- Gross service value.
- Platform fees.
- Net provider earnings.
- Recent activity.

## Customer

Display:
- Active bookings.
- Completed bookings.
- Total spending.
- Recent transactions.

All dashboard metrics must derive from the underlying demonstration records. Do not create unrelated static numbers that contradict the transaction data.

# 9. Technical Architecture

## Frontend

- Next.js with App Router.
- React.
- TypeScript in strict mode.
- Tailwind CSS.
- shadcn/ui for reusable interface components.
- Lucide icons.
- Recharts for analytics visualizations.

Use the current stable versions supported by the project environment. Do not downgrade dependencies unnecessarily.

## Application Structure

Organize the application around feature modules rather than placing all business logic inside page components.

Suggested structure:

```text
servehub/
├── public/
├── docs/
│   ├── PRD.md
│   ├── SYSTEM_ARCHITECTURE.md
│   ├── DATABASE_SCHEMA.md
│   ├── DEMO_SCOPE.md
│   └── IMPLEMENTATION_PLAN.md
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   ├── customer/
│   │   ├── provider/
│   │   ├── admin/
│   │   └── demo/
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── marketplace/
│   │   ├── dashboard/
│   │   └── shared/
│   ├── modules/
│   │   ├── authentication/
│   │   ├── marketplace/
│   │   ├── customers/
│   │   ├── providers/
│   │   ├── bookings/
│   │   ├── transactions/
│   │   ├── service-charges/
│   │   └── administration/
│   ├── lib/
│   ├── data/
│   ├── hooks/
│   └── types/
├── package.json
├── README.md
└── ...
```

This is a logical starting structure. Adjust it where there is a clear architectural reason, but document significant deviations.

## Data Architecture

For the complimentary demonstration, use a seeded mock-data architecture with a persistence adapter.

Initial implementation:
- Seeded demonstration records.
- Local persistence using localStorage where appropriate.
- Centralized data-access interfaces.
- Typed domain models.
- Deterministic transaction and booking workflows.

Do not scatter localStorage access across components.

Create repository interfaces so that the mock implementation can later be replaced with a real database without rewriting the UI.

Important limitation: localStorage is browser-specific and does not synchronize different users or devices. This is acceptable for the self-contained demonstration but must not be represented as production multi-user infrastructure.

Do not introduce a real backend, database service or paid infrastructure unless it becomes necessary and is explicitly approved.

# 10. Authentication and Demo Access

The demonstration must be immediately accessible to stakeholders.

Provide preconfigured demonstration access for:

- Customer
- Provider
- Administrator

A demo access screen should allow users to select a role or enter through clearly identified demo accounts.

Use mock authentication and role-aware navigation.

The demo must not collect real passwords or sensitive personal information.

Do not present mock authentication as production-secure authentication.

# 11. User Experience and Design Direction

The design should feel like a professionally funded SaaS marketplace.

Design principles:

- Premium, contemporary visual language.
- Clear information hierarchy.
- Consistent spacing and typography.
- Restrained use of gradients.
- Strong visual distinction between customer, provider and administrator experiences.
- Clean cards and data tables.
- Responsive navigation.
- High-quality empty states.
- Meaningful loading and success states.
- Clear error handling.
- Smooth but restrained transitions.
- Mobile and desktop responsiveness.

Avoid:
- Generic dashboard templates.
- Excessive gradients.
- Unnecessary animations.
- Cluttered layouts.
- Placeholder buttons.
- Inconsistent component styling.
- Fake interactions that do not update application state.

Use a consistent design system with reusable tokens and components.

# 12. Demo Onboarding

Include an interactive introduction that helps stakeholders understand the platform.

The experience should explain:

- What ServeHub does.
- How customers discover services.
- How providers manage their listings.
- How bookings are processed.
- How platform service charges work.
- How administrators monitor the business.

Provide separate guided walkthroughs for customer, provider and administrator experiences.

Walkthroughs must be dismissible and must not obstruct normal navigation.

# 13. Security and Scope Boundaries

This is a demonstration environment.

Explicitly exclude:
- Real payment processing.
- Actual bank settlement.
- Production KYC.
- Real identity documents.
- Sensitive customer data.
- Production authentication guarantees.
- Production compliance certification.
- Actual client business integrations.

Use synthetic demonstration data.

Clearly label simulated records and payments.

Do not store secrets in client-side code or commit environment credentials.

# 14. Quality Assurance

Before delivery, verify:

- All major routes render correctly.
- Navigation works.
- Marketplace search and filtering work.
- Customer booking submission works.
- Provider booking acceptance and rejection work.
- Checkout calculations are correct.
- Both service-charge models work.
- Historical transaction calculations remain unchanged.
- Booking status transitions are valid.
- Dashboard analytics reflect actual demo records.
- Role-based navigation works.
- Data persistence works within the same browser.
- Mobile layouts are usable.
- No major console errors remain.
- No placeholder controls are presented as functional features.

Run linting, type checking and production build validation.

# 15. Delivery Requirements

The final demonstration should include:

1. A deployed, responsive ServeHub application.
2. Customer demonstration access.
3. Provider demonstration access.
4. Administrator demonstration access.
5. Functional end-to-end booking workflow.
6. Functional service-charge engine.
7. Simulated checkout and transactions.
8. Demonstration analytics.
9. Guided onboarding.
10. README with setup and demonstration instructions.
11. Technical documentation.
12. Known limitations and future production recommendations.

# 16. Project Success Criteria

ServeHub is successful when a stakeholder can independently explore the marketplace, switch between demonstration roles, complete a simulated booking, inspect the transaction and understand how the platform generates service-charge revenue.

The stakeholder should leave with evidence that L2 Signals Services can engineer the underlying marketplace infrastructure and adapt it to their eventual business requirements.

**Final positioning:**

ServeHub is a configurable marketplace demonstration engineered by L2 Signals Services. It demonstrates platform architecture and functionality, not the prospective client's undisclosed business model.