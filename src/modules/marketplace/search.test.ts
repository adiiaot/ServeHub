import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { seedDemoDataset } from "@/data/seed";
import { normalizeCategorySlug, normalizeSearchQuery, normalizeSearchSort, searchListings } from "./search";

describe("marketplace search", () => {
  it("matches active listings across service details and category context", () => {
    const results = searchListings(seedDemoDataset, { query: "electrical", sort: "recommended" });
    assert.equal(results.length, 1);
    assert.equal(results[0]?.listing.id, "listing_home_01");
    assert.equal(results[0]?.category.slug, "home-maintenance");
  });

  it("filters by category and sorts prices using integer values", () => {
    const automotive = searchListings(seedDemoDataset, { query: "", categorySlug: "automotive", sort: "recommended" });
    assert.equal(automotive.length, 1);
    const ascending = searchListings(seedDemoDataset, { query: "", sort: "price_asc" });
    assert.equal(ascending[0]?.listing.id, "listing_property_01");
  });

  it("bounds and normalizes untrusted URL filters", () => {
    assert.equal(normalizeSearchQuery("  service  "), "service");
    assert.equal(normalizeSearchQuery("q".repeat(150)).length, 100);
    assert.equal(normalizeSearchQuery(["service"]), "");
    assert.equal(normalizeCategorySlug("Home-Maintenance"), "home-maintenance");
    assert.equal(normalizeCategorySlug("../../admin"), undefined);
    assert.equal(normalizeSearchSort("unknown"), "recommended");
  });
});
