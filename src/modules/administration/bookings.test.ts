import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { seedDemoDataset } from "@/data/seed";
import { filterAdminBookings, type AdminBookingRecord } from "./bookings";

const records: AdminBookingRecord[] = seedDemoDataset.bookings.map((booking) => ({
  booking,
  listingTitle: seedDemoDataset.listings.find((item) => item.id === booking.listingId)?.title ?? "",
  customerName: seedDemoDataset.users.find((item) => item.id === booking.customerId)?.displayName ?? "",
  providerName: seedDemoDataset.providers.find((item) => item.id === booking.providerId)?.businessName ?? "",
}));

describe("admin booking filters", () => {
  it("searches visible booking, listing, customer, and provider fields case-insensitively", () => {
    assert.equal(filterAdminBookings(records, "sh-2026-1002", "all").length, 1);
    assert.equal(filterAdminBookings(records, "Maya Okafor", "all").length, 2);
    assert.equal(filterAdminBookings(records, "Northline Works", "all").length, 2);
    assert.equal(filterAdminBookings(records, "electrical", "all").length, 1);
  });

  it("combines the status filter with search and preserves the source records", () => {
    assert.equal(filterAdminBookings(records, "", "pending").length, 1);
    assert.equal(filterAdminBookings(records, "operations", "accepted").length, 0);
    assert.equal(filterAdminBookings(records, "grounds", "accepted").length, 1);
    assert.equal(records.length, seedDemoDataset.bookings.length);
  });
});
