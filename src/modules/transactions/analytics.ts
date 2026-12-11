import type { DemoDataset, Transaction } from "@/types/domain";

export interface AdminMetrics {
  totalCustomers: number;
  totalProviders: number;
  totalListings: number;
  totalBookings: number;
  completedBookings: number;
  pendingBookings: number;
  grossTransactionVolumeMinor: number;
  platformRevenueMinor: number;
  recentTransactions: Transaction[];
}

export interface ProviderMetrics {
  totalListings: number;
  totalBookings: number;
  pendingRequests: number;
  completedServices: number;
  grossServiceValueMinor: number;
  platformFeesMinor: number;
  netEarningsMinor: number;
}

export interface CustomerMetrics {
  activeBookings: number;
  completedBookings: number;
  totalSpendingMinor: number;
  recentTransactions: Transaction[];
}

function sumSafeMinor(values: number[]): number {
  const total = values.reduce((sum, amount) => sum + amount, 0);
  if (!Number.isSafeInteger(total)) throw new RangeError("Analytics total exceeds the supported monetary range.");
  return total;
}

function sortRecent(transactions: Transaction[], limit = 5): Transaction[] {
  return [...transactions]
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt))
    .slice(0, limit);
}

function successfulTransactions(dataset: DemoDataset): Transaction[] {
  return dataset.transactions.filter((transaction) => transaction.status === "successful" && transaction.simulated);
}

/** Derives administrator metrics only from the seeded/persisted demo records. */
export function getAdminMetrics(dataset: DemoDataset): AdminMetrics {
  const successful = successfulTransactions(dataset);
  return {
    totalCustomers: dataset.users.filter((user) => user.role === "customer").length,
    totalProviders: dataset.providers.length,
    totalListings: dataset.listings.filter((listing) => listing.isActive).length,
    totalBookings: dataset.bookings.length,
    completedBookings: dataset.bookings.filter((booking) => booking.status === "completed").length,
    pendingBookings: dataset.bookings.filter((booking) => booking.status === "pending").length,
    grossTransactionVolumeMinor: sumSafeMinor(successful.map((transaction) => transaction.servicePriceMinor)),
    platformRevenueMinor: sumSafeMinor(successful.map((transaction) => transaction.platformFeeMinor)),
    recentTransactions: sortRecent(dataset.transactions),
  };
}

/** Derives provider earnings and activity from bookings and successful simulated transactions. */
export function getProviderMetrics(dataset: DemoDataset, providerId: string): ProviderMetrics {
  const bookings = dataset.bookings.filter((booking) => booking.providerId === providerId);
  const bookingIds = new Set(bookings.map((booking) => booking.id));
  const successful = successfulTransactions(dataset).filter((transaction) => bookingIds.has(transaction.bookingId));

  return {
    totalListings: dataset.listings.filter((listing) => listing.providerId === providerId).length,
    totalBookings: bookings.length,
    pendingRequests: bookings.filter((booking) => booking.status === "pending").length,
    completedServices: bookings.filter((booking) => booking.status === "completed").length,
    grossServiceValueMinor: sumSafeMinor(successful.map((transaction) => transaction.servicePriceMinor)),
    platformFeesMinor: sumSafeMinor(successful.map((transaction) => transaction.platformFeeMinor)),
    netEarningsMinor: sumSafeMinor(successful.map((transaction) => transaction.providerEarningsMinor)),
  };
}

/** Derives customer spend from successful simulated transactions, excluding pending/failed records. */
export function getCustomerMetrics(dataset: DemoDataset, customerId: string): CustomerMetrics {
  const bookings = dataset.bookings.filter((booking) => booking.customerId === customerId);
  const bookingIds = new Set(bookings.map((booking) => booking.id));
  const customerTransactions = dataset.transactions.filter((transaction) => bookingIds.has(transaction.bookingId));
  const successful = customerTransactions.filter((transaction) => transaction.status === "successful" && transaction.simulated);

  return {
    activeBookings: bookings.filter((booking) => ["pending", "accepted", "awaiting_payment", "confirmed", "in_progress"].includes(booking.status)).length,
    completedBookings: bookings.filter((booking) => booking.status === "completed").length,
    totalSpendingMinor: sumSafeMinor(successful.map((transaction) => transaction.customerTotalMinor)),
    recentTransactions: sortRecent(customerTransactions),
  };
}
