import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { calculateFeeBreakdown, InvalidFeeConfigurationError } from "./engine";
import type { FeeConfiguration } from "@/types/domain";

const customerPaid: FeeConfiguration = {
  id: "fee-customer",
  model: "customer_paid",
  currency: "NGN",
  rule: { kind: "percentage", basisPoints: 1000 },
  effectiveAt: "2026-11-01T00:00:00.000Z",
  updatedBy: "admin-1",
};

describe("calculateFeeBreakdown", () => {
  it("adds a percentage fee to the customer total in customer-paid mode", () => {
    assert.deepEqual(calculateFeeBreakdown(12_500_000, "NGN", customerPaid), {
      servicePriceMinor: 12_500_000,
      platformFeeMinor: 1_250_000,
      customerTotalMinor: 13_750_000,
      providerEarningsMinor: 12_500_000,
      platformRevenueMinor: 1_250_000,
      currency: "NGN",
    });
  });

  it("deducts the fee from provider earnings without changing the customer total", () => {
    const config: FeeConfiguration = { ...customerPaid, model: "provider_deducted" };
    const result = calculateFeeBreakdown(12_500_000, "NGN", config);
    assert.equal(result.customerTotalMinor, 12_500_000);
    assert.equal(result.providerEarningsMinor, 11_250_000);
    assert.equal(result.platformRevenueMinor, 1_250_000);
  });

  it("supports fixed fees and rounds percentages half-up in minor units", () => {
    const fixed: FeeConfiguration = { ...customerPaid, rule: { kind: "fixed", amountMinor: 250_000 } };
    assert.equal(calculateFeeBreakdown(10_000_000, "NGN", fixed).platformFeeMinor, 250_000);
    const half: FeeConfiguration = { ...customerPaid, rule: { kind: "percentage", basisPoints: 5000 } };
    assert.equal(calculateFeeBreakdown(3, "NGN", half).platformFeeMinor, 2);
  });

  it("rejects unsafe, fractional, mismatched, or excessive fee inputs", () => {
    assert.throws(() => calculateFeeBreakdown(1.5, "NGN", customerPaid), InvalidFeeConfigurationError);
    assert.throws(() => calculateFeeBreakdown(100, "USD", customerPaid), InvalidFeeConfigurationError);
    const excessive: FeeConfiguration = { ...customerPaid, model: "provider_deducted", rule: { kind: "fixed", amountMinor: 101 } };
    assert.throws(() => calculateFeeBreakdown(100, "NGN", excessive), InvalidFeeConfigurationError);
  });
});
