import type { DemoDataset, ServiceListing } from "@/types/domain";

export type PricingUnit = "per visit" | "per session" | "per day" | "per project";

export interface ListingDraft {
  title: string;
  description: string;
  categoryId: string;
  priceMinor: number;
  pricingUnit: PricingUnit;
}

export class ListingValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ListingValidationError";
  }
}

const pricingUnits: readonly PricingUnit[] = ["per visit", "per session", "per day", "per project"];

/** Validates provider-owned listing input and creates a synthetic listing using a local approved category image. */
export function createServiceListing(
  dataset: DemoDataset,
  providerId: string,
  draft: ListingDraft,
  id: string,
  timestamp: string,
): ServiceListing {
  const provider = dataset.providers.find((item) => item.id === providerId);
  const category = dataset.categories.find((item) => item.id === draft.categoryId && item.isActive);
  const title = draft.title.trim();
  const description = draft.description.trim();

  if (!provider) throw new ListingValidationError("The provider profile was not found.");
  if (!category) throw new ListingValidationError("Choose an active service category.");
  if (title.length < 3 || title.length > 100) throw new ListingValidationError("Service title must be between 3 and 100 characters.");
  if (description.length < 12 || description.length > 1000) throw new ListingValidationError("Service description must be between 12 and 1000 characters.");
  if (!Number.isSafeInteger(draft.priceMinor) || draft.priceMinor < 1) throw new ListingValidationError("Price must be a positive safe integer in minor units.");
  if (!pricingUnits.includes(draft.pricingUnit)) throw new ListingValidationError("Choose a supported pricing unit.");
  if (!/^[A-Za-z0-9_-]{1,80}$/.test(id) || !Number.isFinite(Date.parse(timestamp))) {
    throw new ListingValidationError("Listing identifiers and timestamps must be valid.");
  }

  return {
    id,
    providerId,
    categoryId: category.id,
    title,
    description,
    priceMinor: draft.priceMinor,
    currency: dataset.feeConfiguration.currency,
    pricingUnit: draft.pricingUnit,
    locationLabel: provider.locationLabel,
    imageAsset: category.imageAsset,
    isActive: true,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

/** Changes the active flag only when the listing belongs to the current provider. */
export function setServiceListingActive(
  dataset: DemoDataset,
  providerId: string,
  listingId: string,
  isActive: boolean,
  updatedAt: string,
): DemoDataset {
  if (!Number.isFinite(Date.parse(updatedAt))) throw new ListingValidationError("Update timestamp must be valid.");
  const listing = dataset.listings.find((item) => item.id === listingId);
  if (!listing || listing.providerId !== providerId) throw new ListingValidationError("This listing is not owned by the active provider.");
  if (isActive && !dataset.categories.some((category) => category.id === listing.categoryId && category.isActive)) {
    throw new ListingValidationError("Activate the service category before reactivating this listing.");
  }

  return {
    ...dataset,
    listings: dataset.listings.map((item) => item.id === listingId ? { ...item, isActive, updatedAt } : item),
  };
}

/** Updates an existing provider-owned listing while preserving its original creation timestamp. */
export function updateServiceListing(
  dataset: DemoDataset,
  providerId: string,
  listingId: string,
  draft: ListingDraft,
  updatedAt: string,
): ServiceListing {
  const existing = dataset.listings.find((item) => item.id === listingId && item.providerId === providerId);
  if (!existing) throw new ListingValidationError("This listing is not owned by the active provider.");
  const updated = createServiceListing(dataset, providerId, draft, existing.id, updatedAt);
  return { ...updated, createdAt: existing.createdAt, isActive: existing.isActive };
}
