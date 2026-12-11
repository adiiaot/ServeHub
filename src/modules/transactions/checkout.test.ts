import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { seedDemoDataset } from "@/data/seed";
import { beginSimulatedCheckout, settleSimulatedCheckout, SimulatedCheckoutError } from "./checkout";

const customerId = "user_customer_02";
const time = "2026-12-10T10:00:00.000Z";

describe("simulated checkout", () => {
  it("snapshots fee settings and completes an accepted booking without a real payment", () => {
    const booking = seedDemoDataset.bookings.find((item) => item.id === "booking_1002")!;
    const accepted = { ...booking, status: "accepted" as const };
    const started = beginSimulatedCheckout(accepted, customerId, seedDemoDataset.feeConfiguration, {
      transactionId: "tx_test_01",
      reference: "SH-TX-TEST-01",
      createdAt: time,
    });
    assert.equal(started.transaction.status, "pending");
    assert.equal(started.transaction.simulated, true);
    assert.notEqual(started.transaction.feeConfigurationSnapshot, seedDemoDataset.feeConfiguration);

    const settled = settleSimulatedCheckout(started.booking, started.transaction, customerId, "successful", time);
    assert.equal(settled.booking.status, "confirmed");
    assert.equal(settled.transaction.status, "successful");
    assert.equal(settled.transaction.providerEarningsMinor, 7_650_000);
  });

  it("keeps failed payments simulated, retryable, and rejects tampered amounts", () => {
    const booking = seedDemoDataset.bookings.find((item) => item.id === "booking_1002")!;
    const started = beginSimulatedCheckout({ ...booking, status: "accepted" }, customerId, seedDemoDataset.feeConfiguration, {
      transactionId: "tx_test_02",
      reference: "SH-TX-TEST-02",
      createdAt: time,
    });
    const failed = settleSimulatedCheckout(started.booking, started.transaction, customerId, "failed", time);
    assert.equal(failed.transaction.status, "failed");
    assert.equal(failed.booking.status, "accepted");

    assert.throws(
      () => settleSimulatedCheckout(started.booking, { ...started.transaction, platformFeeMinor: 0 }, customerId, "successful", time),
      SimulatedCheckoutError,
    );
  });
});
