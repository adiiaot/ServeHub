"use client";

import { useMemo, useState } from "react";
import { CalendarDays, Search, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { BrowserDemoSessionStore } from "@/modules/authentication/demo-auth";
import { demoRepository } from "@/modules/marketplace/repository";
import { createBookingNotification, withBookingNotification } from "@/modules/notifications/events";
import { transitionBooking } from "@/modules/bookings/transitions";
import { formatMoney } from "@/lib/money";
import { useDemoData } from "@/hooks/use-demo-data";
import { filterAdminBookings, type AdminBookingStatusFilter } from "@/modules/administration/bookings";
import type { BookingStatus } from "@/types/domain";

export function AdminBookings() {
  const dataset = useDemoData();
  const [message, setMessage] = useState("");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<AdminBookingStatusFilter>("all");

  function cancelBooking(bookingId: string) {
    try {
      const current = demoRepository.read();
      const identity = new BrowserDemoSessionStore().read();
      const booking = current.bookings.find((item) => item.id === bookingId);
      if (!booking || identity?.role !== "admin") throw new Error("Administrator demo role required.");
      const now = new Date().toISOString();
      const cancelled = transitionBooking(booking, "admin_cancel", { userId: identity.userId, role: "admin" }, now);
      const transactions = current.transactions.map((transaction) =>
        transaction.id === booking.transactionId && transaction.status === "pending"
          ? { ...transaction, status: "failed" as const, completedAt: now }
          : transaction,
      );
      const next = { ...current, bookings: current.bookings.map((item) => item.id === bookingId ? cancelled : item), transactions };
      const notification = createBookingNotification(current, cancelled, "booking_cancelled", identity.userId, now, `notification_${crypto.randomUUID().replaceAll("-", "")}`);
      demoRepository.save(withBookingNotification(next, notification));
      setMessage("");
    } catch {
      setMessage("This booking cannot be changed from its current state.");
    }
  }

  const bookingRecords = useMemo(() => filterAdminBookings(dataset.bookings.map((booking) => ({
    booking,
    listingTitle: dataset.listings.find((item) => item.id === booking.listingId)?.title ?? "Unavailable listing",
    customerName: dataset.users.find((item) => item.id === booking.customerId)?.displayName ?? "Unknown customer",
    providerName: dataset.providers.find((item) => item.id === booking.providerId)?.businessName ?? "Unknown provider",
  })), query, statusFilter), [dataset, query, statusFilter]);

  return (
    <div className="admin-booking-list" data-tour="admin-booking-monitoring">
      {message && <p className="form-error" role="alert">{message}</p>}
      <div className="admin-booking-filters">
        <label><span>Search bookings</span><span className="admin-booking-search"><Search size={15} aria-hidden="true" /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Reference, service, customer, provider" /></span></label>
        <label><span>Booking status</span><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as AdminBookingStatusFilter)}>
          <option value="all">All statuses</option>
          {(["pending", "accepted", "rejected", "awaiting_payment", "confirmed", "in_progress", "completed", "cancelled"] satisfies BookingStatus[]).map((status) => <option value={status} key={status}>{status.replaceAll("_", " ")}</option>)}
        </select></label>
      </div>
      {bookingRecords.length ? bookingRecords.map(({ booking }) => {
        const listing = dataset.listings.find((item) => item.id === booking.listingId);
        const customer = dataset.users.find((item) => item.id === booking.customerId);
        const provider = dataset.providers.find((item) => item.id === booking.providerId);
        const cancellable = ["pending", "accepted", "awaiting_payment"].includes(booking.status);
        return (
          <Card className="booking-record" key={booking.id}>
            <div className="booking-record-main">
              <div className="booking-record-title"><div><p>{booking.reference}</p><h2>{listing?.title ?? "Unavailable listing"}</h2><span>{customer?.displayName} → {provider?.businessName}</span></div><StatusBadge status={booking.status} /></div>
              <div className="booking-record-meta"><span><CalendarDays size={14} /> {new Date(booking.requestedDate).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" })}</span><strong>{formatMoney(booking.servicePriceMinor, booking.currency)}</strong></div>
              {cancellable && <div className="booking-actions"><button className="quiet-action" type="button" onClick={() => cancelBooking(booking.id)}><X size={14} /> Cancel as admin</button></div>}
            </div>
          </Card>
        );
      }) : <Card className="workspace-empty"><CalendarDays size={23} /><h2>No matching bookings</h2><p>{dataset.bookings.length ? "Try a different search or status filter." : "New booking requests will appear here."}</p></Card>}
    </div>
  );
}
