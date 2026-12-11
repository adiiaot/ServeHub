import type { Booking, BookingStatus, UserRole } from "@/types/domain";

const bookingActions = [
  "provider_accept",
  "provider_reject",
  "customer_begin_checkout",
  "payment_succeeded",
  "payment_failed",
  "provider_start_service",
  "provider_complete_service",
  "customer_cancel",
  "admin_cancel",
] as const;

export type BookingAction = (typeof bookingActions)[number];

export interface BookingActor {
  userId: string;
  role: UserRole;
  providerId?: string;
}

export class InvalidBookingTransitionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidBookingTransitionError";
  }
}

const nextStatus: Record<BookingStatus, Partial<Record<BookingAction, BookingStatus>>> = {
  pending: {
    provider_accept: "accepted",
    provider_reject: "rejected",
    customer_cancel: "cancelled",
    admin_cancel: "cancelled",
  },
  accepted: {
    customer_begin_checkout: "awaiting_payment",
    customer_cancel: "cancelled",
    admin_cancel: "cancelled",
  },
  rejected: {},
  awaiting_payment: {
    payment_succeeded: "confirmed",
    payment_failed: "accepted",
    customer_cancel: "cancelled",
    admin_cancel: "cancelled",
  },
  confirmed: {
    provider_start_service: "in_progress",
  },
  in_progress: {
    provider_complete_service: "completed",
  },
  completed: {},
  cancelled: {},
};

function authorizeAction(booking: Booking, action: BookingAction, actor: BookingActor): void {
  if (action === "admin_cancel") {
    if (actor.role !== "admin") throw new InvalidBookingTransitionError("Only an administrator can use this action.");
    return;
  }

  if (action.startsWith("provider_")) {
    if (actor.role !== "provider" || !actor.userId || actor.providerId !== booking.providerId) {
      throw new InvalidBookingTransitionError("Only the assigned provider can perform this action.");
    }
    return;
  }

  if (actor.role !== "customer" || actor.userId !== booking.customerId) {
    throw new InvalidBookingTransitionError("Only the booking customer can perform this action.");
  }
}

/** Applies one explicitly permitted booking action and returns a new record. */
export function transitionBooking(
  booking: Booking,
  action: BookingAction,
  actor: BookingActor,
  transitionedAt: string,
): Booking {
  if (!bookingActions.includes(action)) {
    throw new InvalidBookingTransitionError("Unknown booking action.");
  }
  if (!Number.isFinite(Date.parse(transitionedAt))) {
    throw new InvalidBookingTransitionError("Transition timestamp must be a valid ISO date string.");
  }

  authorizeAction(booking, action, actor);
  const transitions = nextStatus[booking.status];
  if (!transitions) throw new InvalidBookingTransitionError("Booking has an unknown current status.");
  const status = transitions[action];
  if (!status) {
    throw new InvalidBookingTransitionError(`Action '${action}' is not allowed from '${booking.status}'.`);
  }

  return { ...booking, status, updatedAt: transitionedAt };
}
