import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { seedDemoDataset } from "@/data/seed";
import { createServiceListing, ListingValidationError, setServiceListingActive, updateServiceListing } from "./listings";

const timestamp = "2026-12-10T10:00:00.000Z";

describe("provider service listing rules", () => {
  it("creates a listing from validated provider input and category-owned local imagery", () => {
    const listing = createServiceListing(seedDemoDataset, "provider_01", {
      title: "Seasonal home inspection",
      description: "A synthetic example of a seasonal home inspection appointment.",
      categoryId: "category_home",
      priceMinor: 5_000_000,
      pricingUnit: "per visit",
    }, "listing_new_test", timestamp);
    assert.equal(listing.currency, "NGN");
    assert.equal(listing.imageAsset, "/images/categories/home-maintenance.webp");
    assert.equal(listing.isActive, true);
  });

  it("rejects invalid input and prevents changes to another provider's listing", () => {
    assert.throws(() => createServiceListing(seedDemoDataset, "provider_01", {
      title: "x",
      description: "too short",
      categoryId: "category_home",
      priceMinor: 0,
      pricingUnit: "per visit",
    }, "listing_bad", timestamp), ListingValidationError);
    assert.throws(() => setServiceListingActive(seedDemoDataset, "provider_02", "listing_home_01", false, timestamp), ListingValidationError);
  });

  it("updates a listing without changing its original creation timestamp", () => {
    const original = seedDemoDataset.listings[0]!;
    const updated = updateServiceListing(seedDemoDataset, original.providerId, original.id, {
      title: "Updated electrical inspection",
      description: "An updated synthetic description for the sample inspection service.",
      categoryId: original.categoryId,
      priceMinor: original.priceMinor + 100,
      pricingUnit: "per visit",
    }, timestamp);
    assert.equal(updated.createdAt, original.createdAt);
    assert.equal(updated.updatedAt, timestamp);
    assert.equal(updated.priceMinor, original.priceMinor + 100);
  });
});
