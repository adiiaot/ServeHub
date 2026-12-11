# Data Model and Database Schema

This document describes the planned logical schema for the demonstration. No database is provisioned in the foundation phase. Initial persistence will use seeded, typed records behind repository interfaces.

## Entities

### User

| Field | Type | Notes |
| --- | --- | --- |
| id | string | Stable demo identifier |
| role | `customer \| provider \| admin` | Role-aware demo navigation |
| displayName | string | Synthetic display name |
| email | string | Synthetic demo address; never a login secret |
| createdAt | ISO timestamp | Deterministic seed value |
| isActive | boolean | Synthetic account status; does not provide production access control |

### ProviderProfile

`id`, `userId`, `businessName`, `summary`, `locationLabel`, `rating`, `reviewCount`, `verificationStatus` (`pending | approved | rejected`), `isAvailable`, `avatarAsset`. References one provider user; review status is synthetic administrator-controlled demo state and is not identity verification. Availability controls demo booking requests only.

### Category

`id`, `name`, `slug`, `description`, `imageAsset`, `imageAlt`, `isActive`, `sortOrder`. Categories are configurable records, not business-logic branches.

### ServiceListing

`id`, `providerId`, `categoryId`, `title`, `description`, `priceMinor`, `currency`, `pricingUnit`, `locationLabel`, `imageAsset`, `isActive`, `createdAt`, `updatedAt`.

### Booking

`id`, `reference`, `customerId`, `providerId`, `listingId`, `requestedDate`, `customerNotes`, `status`, `servicePriceMinor`, `currency`, `createdAt`, `updatedAt`, optional `transactionId`.

Valid statuses and transitions are defined by the booking domain service and the authoritative product scope. Historical amounts are retained on the booking/transaction rather than recomputed from a listing's current price.

### FeeConfiguration

`id`, `model` (`customer-paid` or `provider-deducted`), `kind` (`percentage` or `fixed`), `rateBasisPoints` or `fixedAmountMinor`, `currency`, `effectiveAt`, `updatedBy`.

Percentage rates use integer basis points to avoid floating-point percentages.
The engine bounds rates to 0–10,000 basis points, calculates with `bigint`, and rounds to the nearest minor unit using half-up rounding. Provider-deducted fees are additionally capped by the transaction's service price.

### Transaction

`id`, `bookingId`, `reference`, `status`, `servicePriceMinor`, `platformFeeMinor`, `customerTotalMinor`, `providerEarningsMinor`, `currency`, `feeConfigurationSnapshot`, `simulated`, `createdAt`, optional `completedAt`.

The fee configuration snapshot is immutable historical evidence; later admin configuration changes do not alter past transactions.

### Review

`id`, `bookingId`, `customerId`, `providerId`, `rating`, `comment`, `createdAt`. Creation is allowed only for completed bookings.

### DemoNotification

`id`, optional `bookingId`, optional `providerId`, optional `transactionId`, `kind`, `actorId`, `targetUserIds`, `createdAt`. Each record references an actual synthetic workflow event and is displayed only to its target demo accounts. Records are stored with the browser-local dataset; there is no remote delivery or unread synchronization.

## Persistence notes

- Monetary values are integer minor units with an explicit ISO currency code. Any currency-specific exponent is centralized in money utilities.
- Seed data uses stable IDs and internally consistent relationships.
- Repositories expose typed methods for users, categories, listings, bookings, settings, transactions, and reviews.
- The local adapter may persist browser changes in one versioned namespace; access is centralized and guarded for server rendering/storage errors.
- A future database migration should add foreign keys, uniqueness constraints, audit timestamps, and transactional booking/checkout operations. Local storage is not a concurrency or authorization boundary.
