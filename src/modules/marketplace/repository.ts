import { seedDemoDataset } from "@/data/seed";
import type { BookingStatus, DemoDataset, FeeConfiguration, TransactionStatus, UserRole } from "@/types/domain";

export const DEMO_STORAGE_KEY = "servehub:demo-data:v1";

const demoDataListeners = new Set<() => void>();
let cachedDemoDataset: DemoDataset | null = null;

function publishDemoDataset(dataset: DemoDataset): void {
  cachedDemoDataset = JSON.parse(JSON.stringify(dataset)) as DemoDataset;
  for (const listener of demoDataListeners) listener();
}

export function subscribeDemoDataset(listener: () => void): () => void {
  demoDataListeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === DEMO_STORAGE_KEY) {
      cachedDemoDataset = null;
      listener();
    }
  };
  if (typeof window !== "undefined") window.addEventListener("storage", onStorage);
  return () => {
    demoDataListeners.delete(listener);
    if (typeof window !== "undefined") window.removeEventListener("storage", onStorage);
  };
}

export function getDemoDatasetSnapshot(): DemoDataset {
  cachedDemoDataset ??= demoRepository.read();
  return cachedDemoDataset;
}

export function getServerDemoDatasetSnapshot(): DemoDataset {
  return seedDemoDataset;
}

export interface DemoRepository {
  read(): DemoDataset;
  save(dataset: DemoDataset): void;
  reset(): DemoDataset;
}

export type StoragePort = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export class DemoPersistenceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DemoPersistenceError";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isText(value: unknown): value is string {
  return typeof value === "string";
}

function isSafeMinorAmount(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

function isFeeConfiguration(value: unknown): value is FeeConfiguration {
  if (!isRecord(value) || !isRecord(value.rule) || !isText(value.id) || !isText(value.currency)) return false;
  if (value.model !== "customer_paid" && value.model !== "provider_deducted") return false;
  if (value.rule.kind === "fixed") return isSafeMinorAmount(value.rule.amountMinor);
  return value.rule.kind === "percentage" &&
    typeof value.rule.basisPoints === "number" &&
    Number.isInteger(value.rule.basisPoints) &&
    value.rule.basisPoints >= 0 && value.rule.basisPoints <= 10_000;
}

function isBookingStatus(value: unknown): value is BookingStatus {
  return ["pending", "accepted", "rejected", "awaiting_payment", "confirmed", "in_progress", "completed", "cancelled"].includes(String(value));
}

function isTransactionStatus(value: unknown): value is TransactionStatus {
  return ["pending", "successful", "failed", "refunded"].includes(String(value));
}

function isDemoDataset(value: unknown): value is DemoDataset {
  if (!isRecord(value) || value.version !== 1 || !isFeeConfiguration(value.feeConfiguration)) return false;
  const arrays = ["users", "providers", "categories", "listings", "bookings", "transactions", "reviews"];
  if (!arrays.every((key) => Array.isArray(value[key]))) return false;

  const users = value.users as unknown[];
  const providers = value.providers as unknown[];
  const categories = value.categories as unknown[];
  const listings = value.listings as unknown[];
  const bookings = value.bookings as unknown[];
  const transactions = value.transactions as unknown[];
  const reviews = value.reviews as unknown[];
  const notifications = value.notifications;

  const usersValid = users.every((user) => isRecord(user) &&
    isText(user.id) && isText(user.displayName) && isText(user.email) &&
    typeof user.isActive === "boolean" &&
    (user.role === "customer" || user.role === "provider" || user.role === "admin"));
  const providersValid = providers.every((provider) => isRecord(provider) &&
    isText(provider.id) && isText(provider.userId) && isText(provider.businessName) && typeof provider.isAvailable === "boolean" &&
    ["pending", "approved", "rejected", "not_reviewed", "demo_verified"].includes(String(provider.verificationStatus)));
  const categoriesValid = categories.every((category) => isRecord(category) &&
    isText(category.id) && isText(category.slug) && isText(category.name) &&
    isText(category.imageAsset) && isText(category.imageAlt));
  const listingsValid = listings.every((listing) => isRecord(listing) &&
    isText(listing.id) && isText(listing.providerId) && isText(listing.categoryId) &&
    isSafeMinorAmount(listing.priceMinor) && isText(listing.currency));
  const bookingsValid = bookings.every((booking) => isRecord(booking) &&
    isText(booking.id) && isText(booking.customerId) && isText(booking.providerId) &&
    isText(booking.listingId) && isBookingStatus(booking.status) &&
    isSafeMinorAmount(booking.servicePriceMinor));
  const transactionsValid = transactions.every((transaction) => isRecord(transaction) &&
    isText(transaction.id) && isText(transaction.bookingId) && isTransactionStatus(transaction.status) &&
    transaction.simulated === true && isSafeMinorAmount(transaction.servicePriceMinor) &&
    isSafeMinorAmount(transaction.platformFeeMinor) && isSafeMinorAmount(transaction.customerTotalMinor) &&
    isSafeMinorAmount(transaction.providerEarningsMinor) && isFeeConfiguration(transaction.feeConfigurationSnapshot));
  const reviewsValid = reviews.every((review) => isRecord(review) &&
    isText(review.id) && isText(review.bookingId) && typeof review.rating === "number" &&
    Number.isFinite(review.rating) && review.rating >= 1 && review.rating <= 5);
  const notificationKinds = ["booking_requested", "booking_accepted", "booking_rejected", "booking_cancelled", "payment_started", "payment_succeeded", "payment_failed", "service_started", "service_completed", "review_received", "provider_approved", "provider_rejected"];
  const userIds = new Set(users.filter(isRecord).map((user) => String(user.id)));
  const providerIds = new Set(providers.filter(isRecord).map((provider) => String(provider.id)));
  const bookingIds = new Set(bookings.filter(isRecord).map((booking) => String(booking.id)));
  const transactionIds = new Set(transactions.filter(isRecord).map((transaction) => String(transaction.id)));
  const notificationsValid = notifications === undefined || (Array.isArray(notifications) && notifications.every((notification) =>
    isRecord(notification) && isText(notification.id) && notification.id.length <= 128 &&
    (notification.bookingId === undefined || (isText(notification.bookingId) && bookingIds.has(notification.bookingId))) &&
    (notification.providerId === undefined || (isText(notification.providerId) && providerIds.has(notification.providerId))) &&
    (isText(notification.bookingId) || isText(notification.providerId)) &&
    notificationKinds.includes(String(notification.kind)) && isText(notification.actorId) && userIds.has(notification.actorId) &&
    Array.isArray(notification.targetUserIds) && notification.targetUserIds.length <= users.length &&
    notification.targetUserIds.every((userId) => isText(userId) && userIds.has(userId)) &&
    isText(notification.createdAt) && Number.isFinite(Date.parse(notification.createdAt)) &&
    (notification.transactionId === undefined || (isText(notification.transactionId) && transactionIds.has(notification.transactionId)))));

  return usersValid && providersValid && categoriesValid && listingsValid && bookingsValid && transactionsValid && reviewsValid && notificationsValid;
}

function cloneSeed(): DemoDataset {
  return JSON.parse(JSON.stringify(seedDemoDataset)) as DemoDataset;
}

function resolveStorage(provided?: StoragePort): StoragePort | undefined {
  if (provided) return provided;
  if (typeof window === "undefined") return undefined;
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

/** Local-storage adapter for the single-browser demo; not a multi-user data service. */
export class LocalDemoRepository implements DemoRepository {
  constructor(private readonly storage?: StoragePort) {}

  read(): DemoDataset {
    const storage = resolveStorage(this.storage);
    if (!storage) return cloneSeed();

    try {
      const saved = storage.getItem(DEMO_STORAGE_KEY);
      if (!saved) return cloneSeed();
      const parsed: unknown = JSON.parse(saved);
      if (!isDemoDataset(parsed)) return cloneSeed();
      return {
        ...parsed,
        notifications: parsed.notifications ?? [],
        providers: parsed.providers.map((provider) => {
          const legacyStatus = String(provider.verificationStatus);
          const verificationStatus = legacyStatus === "demo_verified" ? "approved" : legacyStatus === "not_reviewed" ? "pending" : provider.verificationStatus;
          return { ...provider, verificationStatus };
        }),
      };
    } catch {
      return cloneSeed();
    }
  }

  save(dataset: DemoDataset): void {
    if (!isDemoDataset(dataset)) throw new DemoPersistenceError("Refusing to persist invalid demonstration records.");
    const storage = resolveStorage(this.storage);
    if (!storage) throw new DemoPersistenceError("Browser storage is unavailable in this environment.");

    try {
      storage.setItem(DEMO_STORAGE_KEY, JSON.stringify(dataset));
      publishDemoDataset(dataset);
    } catch {
      throw new DemoPersistenceError("Unable to save demo data in this browser.");
    }
  }

  reset(): DemoDataset {
    const seed = cloneSeed();
    const storage = resolveStorage(this.storage);
    if (storage) {
      try {
        storage.removeItem(DEMO_STORAGE_KEY);
        publishDemoDataset(seed);
      } catch {
        throw new DemoPersistenceError("Unable to reset demo data in this browser.");
      }
    }
    return seed;
  }
}

export function isUserRole(value: unknown): value is UserRole {
  return value === "customer" || value === "provider" || value === "admin";
}

export const demoRepository = new LocalDemoRepository();
