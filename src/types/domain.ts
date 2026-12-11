export type UserRole = "customer" | "provider" | "admin";
export type CurrencyCode = string;
export type BookingStatus =
  | "pending"
  | "accepted"
  | "rejected"
  | "awaiting_payment"
  | "confirmed"
  | "in_progress"
  | "completed"
  | "cancelled";
export type TransactionStatus = "pending" | "successful" | "failed" | "refunded";
export type FeeModel = "customer_paid" | "provider_deducted";
export type DemoNotificationKind =
  | "booking_requested"
  | "booking_accepted"
  | "booking_rejected"
  | "booking_cancelled"
  | "payment_started"
  | "payment_succeeded"
  | "payment_failed"
  | "service_started"
  | "service_completed"
  | "review_received"
  | "provider_approved"
  | "provider_rejected";

export interface DemoUser {
  id: string;
  role: UserRole;
  displayName: string;
  email: string;
  createdAt: string;
  isActive: boolean;
}

export interface ProviderProfile {
  id: string;
  userId: string;
  businessName: string;
  summary: string;
  locationLabel: string;
  rating: number;
  reviewCount: number;
  verificationStatus: "pending" | "approved" | "rejected";
  isAvailable: boolean;
  avatarAsset?: string;
}

export interface ServiceCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  imageAsset: string;
  imageAlt: string;
  isActive: boolean;
  sortOrder: number;
}

export interface ServiceListing {
  id: string;
  providerId: string;
  categoryId: string;
  title: string;
  description: string;
  priceMinor: number;
  currency: CurrencyCode;
  pricingUnit: string;
  locationLabel: string;
  imageAsset: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Booking {
  id: string;
  reference: string;
  customerId: string;
  providerId: string;
  listingId: string;
  requestedDate: string;
  customerNotes: string;
  status: BookingStatus;
  servicePriceMinor: number;
  currency: CurrencyCode;
  createdAt: string;
  updatedAt: string;
  transactionId?: string;
}

export type FeeRule =
  | { kind: "percentage"; basisPoints: number }
  | { kind: "fixed"; amountMinor: number };

export interface FeeConfiguration {
  id: string;
  model: FeeModel;
  currency: CurrencyCode;
  rule: FeeRule;
  effectiveAt: string;
  updatedBy: string;
}

export interface FeeBreakdown {
  servicePriceMinor: number;
  platformFeeMinor: number;
  customerTotalMinor: number;
  providerEarningsMinor: number;
  platformRevenueMinor: number;
  currency: CurrencyCode;
}

export interface Transaction {
  id: string;
  bookingId: string;
  reference: string;
  status: TransactionStatus;
  servicePriceMinor: number;
  platformFeeMinor: number;
  customerTotalMinor: number;
  providerEarningsMinor: number;
  currency: CurrencyCode;
  feeConfigurationSnapshot: FeeConfiguration;
  simulated: true;
  createdAt: string;
  completedAt?: string;
}

export interface Review {
  id: string;
  bookingId: string;
  customerId: string;
  providerId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface DemoNotification {
  id: string;
  bookingId?: string;
  providerId?: string;
  transactionId?: string;
  kind: DemoNotificationKind;
  actorId: string;
  targetUserIds: string[];
  createdAt: string;
}

export interface DemoDataset {
  version: 1;
  users: DemoUser[];
  providers: ProviderProfile[];
  categories: ServiceCategory[];
  listings: ServiceListing[];
  bookings: Booking[];
  transactions: Transaction[];
  reviews: Review[];
  /** Optional for backwards compatibility with browser-local v1 demo data. */
  notifications?: DemoNotification[];
  feeConfiguration: FeeConfiguration;
}
