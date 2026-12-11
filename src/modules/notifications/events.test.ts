import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { seedDemoDataset } from "@/data/seed";
import { createBookingNotification, createProviderNotification, withBookingNotification } from "./events";

describe("demo notification events", () => {
  it("targets the customer, assigned provider, and admin for a real booking event", () => {
    const booking = seedDemoDataset.bookings.find((item) => item.id === "booking_1002")!;
    const notification = createBookingNotification(seedDemoDataset, booking, "booking_requested", booking.customerId, booking.createdAt, "notification_test");
    assert.deepEqual(notification.targetUserIds.sort(), ["user_admin_01", "user_customer_02", "user_provider_02"]);
    assert.equal(notification.bookingId, booking.id);
  });

  it("prepends a new event without mutating prior browser-local records", () => {
    const booking = seedDemoDataset.bookings[0]!;
    const notification = createBookingNotification(seedDemoDataset, booking, "service_completed", "user_provider_01", booking.updatedAt, "notification_new");
    const next = withBookingNotification(seedDemoDataset, notification);
    assert.equal(next.notifications?.[0]?.id, "notification_new");
    assert.equal(seedDemoDataset.notifications?.[0]?.id, "notification_1001");
  });

  it("targets the provider and administrators for synthetic verification decisions", () => {
    const notification = createProviderNotification(seedDemoDataset, "provider_02", "provider_rejected", "user_admin_01", "2026-12-10T10:00:00.000Z", "notification_review");
    assert.deepEqual(notification.targetUserIds.sort(), ["user_admin_01", "user_provider_02"]);
    assert.equal(notification.providerId, "provider_02");
  });
});
