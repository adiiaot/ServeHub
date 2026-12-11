import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { seedDemoDataset } from "@/data/seed";
import type { DemoDataset } from "@/types/domain";
import { transitionBooking } from "@/modules/bookings/transitions";
import { LocalDemoRepository, type StoragePort } from "@/modules/marketplace/repository";
import { createBookingNotification, withBookingNotification } from "@/modules/notifications/events";
import { beginSimulatedCheckout, settleSimulatedCheckout } from "./checkout";

function memoryStorage(): StoragePort {
  const values = new Map<string, string>();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => { values.set(key, value); },
    removeItem: (key) => { values.delete(key); },
  };
}

describe("connected marketplace demo journey", () => {
  it("persists a request, provider acceptance, simulated payment, service completion, and role updates", () => {
    const repository = new LocalDemoRepository(memoryStorage());
    let dataset: DemoDataset = { ...seedDemoDataset, bookings: [...seedDemoDataset.bookings], transactions: [...seedDemoDataset.transactions], notifications: [...(seedDemoDataset.notifications ?? [])] };
    const customerId = "user_customer_02";
    const providerId = "provider_02";
    const providerUserId = "user_provider_02";
    const adminId = "user_admin_01";
    const at = (minute: number) => `2026-12-10T10:${String(minute).padStart(2, "0")}:00.000Z`;
    let booking = dataset.bookings.find((item) => item.id === "booking_1002")!;

    booking = transitionBooking(booking, "provider_accept", { userId: providerUserId, role: "provider", providerId }, at(1));
    dataset = withBookingNotification({ ...dataset, bookings: dataset.bookings.map((item) => item.id === booking.id ? booking : item) },
      createBookingNotification(dataset, booking, "booking_accepted", providerUserId, at(1), "journey_accepted"));
    repository.save(dataset);

    const checkout = beginSimulatedCheckout(booking, customerId, dataset.feeConfiguration, {
      transactionId: "journey_tx_01", reference: "SH-TX-JOURNEY-01", createdAt: at(2),
    });
    booking = checkout.booking;
    dataset = withBookingNotification({
      ...dataset,
      bookings: dataset.bookings.map((item) => item.id === booking.id ? booking : item),
      transactions: [checkout.transaction, ...dataset.transactions],
    }, createBookingNotification(dataset, booking, "payment_started", customerId, at(2), "journey_payment_started", checkout.transaction.id));
    repository.save(dataset);

    const settled = settleSimulatedCheckout(booking, checkout.transaction, customerId, "successful", at(3));
    booking = settled.booking;
    dataset = withBookingNotification({
      ...dataset,
      bookings: dataset.bookings.map((item) => item.id === booking.id ? booking : item),
      transactions: dataset.transactions.map((item) => item.id === settled.transaction.id ? settled.transaction : item),
    }, createBookingNotification(dataset, booking, "payment_succeeded", customerId, at(3), "journey_payment_succeeded", settled.transaction.id));
    repository.save(dataset);

    booking = transitionBooking(booking, "provider_start_service", { userId: providerUserId, role: "provider", providerId }, at(4));
    dataset = withBookingNotification({ ...dataset, bookings: dataset.bookings.map((item) => item.id === booking.id ? booking : item) },
      createBookingNotification(dataset, booking, "service_started", providerUserId, at(4), "journey_service_started"));
    booking = transitionBooking(booking, "provider_complete_service", { userId: providerUserId, role: "provider", providerId }, at(5));
    dataset = withBookingNotification({ ...dataset, bookings: dataset.bookings.map((item) => item.id === booking.id ? booking : item) },
      createBookingNotification(dataset, booking, "service_completed", providerUserId, at(5), "journey_service_completed"));
    repository.save(dataset);

    const persisted = repository.read();
    const finalBooking = persisted.bookings.find((item) => item.id === booking.id)!;
    const finalTransaction = persisted.transactions.find((item) => item.id === finalBooking.transactionId)!;
    const journeyNotifications = persisted.notifications!.filter((item) => item.id.startsWith("journey_"));
    assert.equal(finalBooking.status, "completed");
    assert.equal(finalTransaction.status, "successful");
    assert.equal(finalTransaction.providerEarningsMinor, 7_650_000);
    assert.equal(finalTransaction.simulated, true);
    assert.equal(journeyNotifications.length, 5);
    assert.ok(journeyNotifications.every((item) => item.targetUserIds.includes(customerId) && item.targetUserIds.includes(providerUserId) && item.targetUserIds.includes(adminId)));
  });
});
