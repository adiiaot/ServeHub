import type { Booking, BookingStatus } from "@/types/domain";

export interface AdminBookingRecord {
  booking: Booking;
  listingTitle: string;
  customerName: string;
  providerName: string;
}

export type AdminBookingStatusFilter = BookingStatus | "all";

/** Filters admin booking rows by status and their visible identifying fields. */
export function filterAdminBookings(
  records: AdminBookingRecord[],
  query: string,
  status: AdminBookingStatusFilter,
): AdminBookingRecord[] {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  return records.filter(({ booking, listingTitle, customerName, providerName }) => {
    if (status !== "all" && booking.status !== status) return false;
    if (!normalizedQuery) return true;
    return [booking.reference, booking.status, listingTitle, customerName, providerName]
      .some((value) => value.toLocaleLowerCase().includes(normalizedQuery));
  });
}
