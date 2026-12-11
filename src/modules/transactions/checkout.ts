import { transitionBooking } from "@/modules/bookings/transitions";
import { calculateFeeBreakdown } from "@/modules/service-charges/engine";
import type { Booking, FeeConfiguration, Transaction } from "@/types/domain";

export interface CheckoutIdentifiers {
  transactionId: string;
  reference: string;
  createdAt: string;
}

export class SimulatedCheckoutError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SimulatedCheckoutError";
  }
}

function isSafeIdentifier(value: string): boolean {
  return /^[A-Za-z0-9_-]{1,64}$/.test(value);
}

/** Moves an accepted booking into simulated checkout and snapshots the active fee configuration. */
export function beginSimulatedCheckout(
  booking: Booking,
  customerId: string,
  feeConfiguration: FeeConfiguration,
  identifiers: CheckoutIdentifiers,
): { booking: Booking; transaction: Transaction } {
  if (
    !isSafeIdentifier(identifiers.transactionId) ||
    !isSafeIdentifier(identifiers.reference) ||
    !Number.isFinite(Date.parse(identifiers.createdAt))
  ) {
    throw new SimulatedCheckoutError("Checkout identifiers and timestamp are required.");
  }

  const updatedBooking = transitionBooking(
    booking,
    "customer_begin_checkout",
    { userId: customerId, role: "customer" },
    identifiers.createdAt,
  );
  const breakdown = calculateFeeBreakdown(booking.servicePriceMinor, booking.currency, feeConfiguration);
  const feeSnapshot: FeeConfiguration = {
    ...feeConfiguration,
    rule: { ...feeConfiguration.rule },
  };

  return {
    booking: { ...updatedBooking, transactionId: identifiers.transactionId },
    transaction: {
      id: identifiers.transactionId,
      bookingId: booking.id,
      reference: identifiers.reference,
      status: "pending",
      servicePriceMinor: breakdown.servicePriceMinor,
      platformFeeMinor: breakdown.platformFeeMinor,
      customerTotalMinor: breakdown.customerTotalMinor,
      providerEarningsMinor: breakdown.providerEarningsMinor,
      currency: breakdown.currency,
      feeConfigurationSnapshot: feeSnapshot,
      simulated: true,
      createdAt: identifiers.createdAt,
    },
  };
}

/** Resolves a pending simulated transaction; failures return the booking to the accepted state for retry. */
export function settleSimulatedCheckout(
  booking: Booking,
  transaction: Transaction,
  customerId: string,
  outcome: "successful" | "failed",
  settledAt: string,
): { booking: Booking; transaction: Transaction } {
  if (!Number.isFinite(Date.parse(settledAt))) {
    throw new SimulatedCheckoutError("Settlement timestamp must be valid.");
  }
  if (
    transaction.bookingId !== booking.id ||
    transaction.status !== "pending" ||
    transaction.simulated !== true ||
    booking.status !== "awaiting_payment" ||
    booking.transactionId !== transaction.id
  ) {
    throw new SimulatedCheckoutError("Only the current pending transaction for an awaiting-payment booking can be settled.");
  }

  const expected = calculateFeeBreakdown(
    booking.servicePriceMinor,
    booking.currency,
    transaction.feeConfigurationSnapshot,
  );
  if (
    transaction.servicePriceMinor !== expected.servicePriceMinor ||
    transaction.platformFeeMinor !== expected.platformFeeMinor ||
    transaction.customerTotalMinor !== expected.customerTotalMinor ||
    transaction.providerEarningsMinor !== expected.providerEarningsMinor ||
    transaction.currency !== expected.currency
  ) {
    throw new SimulatedCheckoutError("Transaction values do not match the saved fee configuration snapshot.");
  }

  const action = outcome === "successful" ? "payment_succeeded" : "payment_failed";
  const updatedBooking = transitionBooking(
    booking,
    action,
    { userId: customerId, role: "customer" },
    settledAt,
  );

  return {
    booking: updatedBooking,
    transaction: { ...transaction, status: outcome, completedAt: settledAt },
  };
}
