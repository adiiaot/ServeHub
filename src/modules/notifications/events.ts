import type { Booking, DemoDataset, DemoNotification, DemoNotificationKind } from "@/types/domain";

/** Creates a local notification record for an actual persisted demo workflow event. */
export function createBookingNotification(
  dataset: DemoDataset,
  booking: Booking,
  kind: DemoNotificationKind,
  actorId: string,
  createdAt: string,
  id: string,
  transactionId?: string,
): DemoNotification {
  const provider = dataset.providers.find((item) => item.id === booking.providerId);
  const providerUserId = provider?.userId;
  const admins = dataset.users.filter((user) => user.role === "admin").map((user) => user.id);
  const targets = kind === "booking_requested"
    ? [booking.customerId, providerUserId, ...admins]
    : kind === "review_received"
      ? [booking.customerId, providerUserId, ...admins]
      : [booking.customerId, providerUserId, ...admins];

  return {
    id,
    bookingId: booking.id,
    ...(transactionId ? { transactionId } : {}),
    kind,
    actorId,
    targetUserIds: [...new Set(targets.filter((userId): userId is string => Boolean(userId)))],
    createdAt,
  };
}

export function createProviderNotification(
  dataset: DemoDataset,
  providerId: string,
  kind: "provider_approved" | "provider_rejected",
  actorId: string,
  createdAt: string,
  id: string,
): DemoNotification {
  const provider = dataset.providers.find((item) => item.id === providerId);
  if (!provider) throw new Error("Provider profile not found.");
  const admins = dataset.users.filter((user) => user.role === "admin").map((user) => user.id);
  return {
    id,
    providerId,
    kind,
    actorId,
    targetUserIds: [...new Set([provider.userId, ...admins])],
    createdAt,
  };
}

export function withBookingNotification(
  dataset: DemoDataset,
  notification: DemoNotification,
): DemoDataset {
  return { ...dataset, notifications: [notification, ...(dataset.notifications ?? [])] };
}
