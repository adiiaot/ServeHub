import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { seedDemoDataset } from "@/data/seed";
import { getAdminMetrics, getCustomerMetrics, getProviderMetrics } from "./analytics";

describe("record-derived dashboard metrics", () => {
  it("counts marketplace activity and only successful simulated revenue", () => {
    const metrics = getAdminMetrics(seedDemoDataset);
    assert.equal(metrics.totalCustomers, 2);
    assert.equal(metrics.totalProviders, 2);
    assert.equal(metrics.totalListings, 6);
    assert.equal(metrics.totalBookings, 4);
    assert.equal(metrics.completedBookings, 1);
    assert.equal(metrics.pendingBookings, 1);
    assert.equal(metrics.grossTransactionVolumeMinor, 12_500_000);
    assert.equal(metrics.platformRevenueMinor, 1_250_000);
  });

  it("derives provider earnings and customer spending from their transactions", () => {
    const provider = getProviderMetrics(seedDemoDataset, "provider_01");
    assert.equal(provider.completedServices, 1);
    assert.equal(provider.netEarningsMinor, 11_250_000);
    assert.equal(provider.platformFeesMinor, 1_250_000);

    const customer = getCustomerMetrics(seedDemoDataset, "user_customer_01");
    assert.equal(customer.completedBookings, 1);
    assert.equal(customer.totalSpendingMinor, 12_500_000);
  });
});
