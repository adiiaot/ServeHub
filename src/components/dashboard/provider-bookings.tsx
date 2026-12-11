"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, Check, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { BrowserDemoSessionStore } from "@/modules/authentication/demo-auth";
import { demoRepository } from "@/modules/marketplace/repository";
import { createBookingNotification, withBookingNotification } from "@/modules/notifications/events";
import { transitionBooking, type BookingAction } from "@/modules/bookings/transitions";
import { formatMoney } from "@/lib/money";
import type { Booking } from "@/types/domain";
import { useDemoData } from "@/hooks/use-demo-data";
import { useDemoSession } from "@/hooks/use-demo-session";

export function ProviderBookings() {
  const dataset = useDemoData();
  const session = useDemoSession();
  const providerUserId = session.identity?.role === "provider" ? session.identity.userId : "";
  const [message, setMessage] = useState("");

  function applyAction(booking: Booking, action: BookingAction) {
    try {
      const current = demoRepository.read();
      const identity = new BrowserDemoSessionStore().read();
      if (!identity || identity.role !== "provider") throw new Error("Provider demo session required.");
      const provider = current.providers.find((item) => item.userId === identity.userId);
      if (!provider) throw new Error("Provider profile not found.");
      const now = new Date().toISOString();
      const updated = transitionBooking(booking, action, { userId: identity.userId, role: "provider", providerId: provider.id }, now);
      const kind = action === "provider_accept" ? "booking_accepted" : action === "provider_reject" ? "booking_rejected" : action === "provider_start_service" ? "service_started" : "service_completed";
      const next = { ...current, bookings: current.bookings.map((item) => item.id === booking.id ? updated : item) };
      const notification = createBookingNotification(current, updated, kind, identity.userId, now, `notification_${crypto.randomUUID().replaceAll("-", "")}`);
      demoRepository.save(withBookingNotification(next, notification));
      setMessage("");
    } catch {
      setMessage("That action is not available for this booking state or provider role.");
    }
  }

  const provider = dataset.providers.find((item) => item.userId === providerUserId);
  const bookings = dataset.bookings
    .filter((booking) => booking.providerId === provider?.id)
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt));

  return (
    <div className="booking-workspace" data-tour="provider-requests">
      {message && <p className="form-error" role="alert">{message}</p>}
      {bookings.length ? bookings.map((booking) => {
        const listing = dataset.listings.find((item) => item.id === booking.listingId);
        const customer = dataset.users.find((item) => item.id === booking.customerId);
        return (
          <Card className="booking-record" key={booking.id}>
            <div className="booking-record-main">
              <div className="booking-record-title">
                <div><p>{booking.reference}</p><h2>{listing?.title ?? "Service listing"}</h2><span>Requested by {customer?.displayName ?? "Demo customer"}</span></div>
                <StatusBadge status={booking.status} />
              </div>
              <div className="booking-record-meta">
                <span><CalendarDays size={14} /> {new Date(booking.requestedDate).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" })}</span>
                <strong>{formatMoney(booking.servicePriceMinor, booking.currency)}</strong>
              </div>
              {booking.customerNotes && <p className="booking-notes">{booking.customerNotes}</p>}
              <div className="booking-actions">
                {booking.status === "pending" && <>
                  <button className="primary-action" type="button" onClick={() => applyAction(booking, "provider_accept")}><Check size={14} /> Accept request</button>
                  <button className="quiet-action" type="button" onClick={() => applyAction(booking, "provider_reject")}><X size={14} /> Decline</button>
                </>}
                {booking.status === "confirmed" && <button className="primary-action" type="button" onClick={() => applyAction(booking, "provider_start_service")}>Mark in progress <ArrowRight size={14} /></button>}
                {booking.status === "in_progress" && <button className="primary-action" type="button" onClick={() => applyAction(booking, "provider_complete_service")}><Check size={14} /> Mark completed</button>}
                {!listing && <span className="form-error">This listing record is unavailable.</span>}
                {listing && <Link className="booking-service-link" href={`/services/${listing.id}`}>Service details <ArrowRight size={14} /></Link>}
              </div>
            </div>
          </Card>
        );
      }) : <Card className="workspace-empty"><CalendarDays size={23} /><h2>No requests yet</h2><p>New synthetic booking requests will appear here for the selected provider.</p></Card>}
    </div>
  );
}
