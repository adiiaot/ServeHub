import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { seedDemoDataset } from "@/data/seed";
import { InvalidBookingTransitionError, transitionBooking } from "./transitions";

const timestamp = "2026-12-10T10:00:00.000Z";

describe("booking lifecycle", () => {
  it("validates roles and assigned provider ownership", () => {
    const booking = seedDemoDataset.bookings.find((item) => item.id === "booking_1002")!;
    assert.throws(
      () => transitionBooking(booking, "provider_accept", { userId: "user_provider_01", role: "provider", providerId: "provider_01" }, timestamp),
      InvalidBookingTransitionError,
    );
    assert.throws(
      () => transitionBooking(booking, "provider_accept", { userId: booking.customerId, role: "customer" }, timestamp),
      InvalidBookingTransitionError,
    );
    const accepted = transitionBooking(booking, "provider_accept", { userId: "user_provider_02", role: "provider", providerId: "provider_02" }, timestamp);
    assert.equal(accepted.status, "accepted");
  });

  it("allows the intended request-to-completion workflow", () => {
    const initial = seedDemoDataset.bookings.find((item) => item.id === "booking_1002")!;
    const provider = { userId: "user_provider_02", role: "provider" as const, providerId: "provider_02" };
    const customer = { userId: initial.customerId, role: "customer" as const };
    const statuses = [
      transitionBooking(initial, "provider_accept", provider, timestamp),
    ];
    statuses.push(transitionBooking(statuses[0], "customer_begin_checkout", customer, timestamp));
    statuses.push(transitionBooking(statuses[1], "payment_succeeded", customer, timestamp));
    statuses.push(transitionBooking(statuses[2], "provider_start_service", provider, timestamp));
    statuses.push(transitionBooking(statuses[3], "provider_complete_service", provider, timestamp));
    assert.deepEqual(statuses.map((item) => item.status), ["accepted", "awaiting_payment", "confirmed", "in_progress", "completed"]);
  });

  it("returns a failed checkout to accepted for retry and prevents terminal changes", () => {
    const pending = seedDemoDataset.bookings.find((item) => item.id === "booking_1002")!;
    const provider = { userId: "user_provider_02", role: "provider" as const, providerId: "provider_02" };
    const customer = { userId: pending.customerId, role: "customer" as const };
    const accepted = transitionBooking(pending, "provider_accept", provider, timestamp);
    const awaiting = transitionBooking(accepted, "customer_begin_checkout", customer, timestamp);
    const retryable = transitionBooking(awaiting, "payment_failed", customer, timestamp);
    assert.equal(retryable.status, "accepted");
    assert.throws(() => transitionBooking(retryable, "provider_complete_service", provider, timestamp), InvalidBookingTransitionError);
  });
});
