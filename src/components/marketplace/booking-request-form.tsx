"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowRight, CalendarDays } from "lucide-react";
import { BrowserDemoSessionStore } from "@/modules/authentication/demo-auth";
import { demoRepository } from "@/modules/marketplace/repository";
import { createBookingNotification, withBookingNotification } from "@/modules/notifications/events";
import type { ServiceListing } from "@/types/domain";
import { useDemoSession } from "@/hooks/use-demo-session";

type BookingRequestFormProps = Readonly<{ listing: ServiceListing }>;

export function BookingRequestForm({ listing }: BookingRequestFormProps) {
  const session = useDemoSession();
  const role = session.identity?.role ?? null;
  const [requestedDate, setRequestedDate] = useState("");
  const [notes, setNotes] = useState("");
  const [message, setMessage] = useState("");
  const [bookingReference, setBookingReference] = useState("");

  function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    if (role !== "customer") {
      setMessage("Choose the Customer demo role before submitting a booking request.");
      return;
    }
    if (!requestedDate || requestedDate < new Date().toISOString().slice(0, 10)) {
      setMessage("Choose today or a future service date.");
      return;
    }

    const identity = new BrowserDemoSessionStore().read();
    if (!identity || identity.role !== "customer") {
      setMessage("Your customer demo session is no longer available. Enter the demo role again.");
      return;
    }

    try {
      const dataset = demoRepository.read();
      const currentListing = dataset.listings.find((item) => item.id === listing.id && item.isActive);
      const currentCategory = currentListing && dataset.categories.find((item) => item.id === currentListing.categoryId && item.isActive);
      const currentProvider = currentListing && dataset.providers.find((item) => item.id === currentListing.providerId);
      const currentProviderAccount = currentProvider && dataset.users.find((item) => item.id === currentProvider.userId);
      const activeCustomer = dataset.users.some((user) => user.id === identity.userId && user.role === "customer" && user.isActive);
      if (!activeCustomer) {
        setMessage("This demo customer account is no longer active.");
        return;
      }
      if (!currentListing || !currentCategory || !currentProvider?.isAvailable || !currentProviderAccount?.isActive) {
        setMessage("This service or provider is not currently accepting demo requests.");
        return;
      }
      const idSuffix = crypto.randomUUID().replaceAll("-", "");
      const now = new Date().toISOString();
      const reference = `SH-${new Date().getUTCFullYear()}-${idSuffix.slice(0, 8).toUpperCase()}`;
      const booking = {
        id: `booking_${idSuffix}`,
        reference,
        customerId: identity.userId,
        providerId: currentListing.providerId,
        listingId: currentListing.id,
        requestedDate: `${requestedDate}T09:00:00.000Z`,
        customerNotes: notes.trim(),
        status: "pending" as const,
        servicePriceMinor: currentListing.priceMinor,
        currency: currentListing.currency,
        createdAt: now,
        updatedAt: now,
      };
      const withBooking = { ...dataset, bookings: [booking, ...dataset.bookings] };
      const notification = createBookingNotification(dataset, booking, "booking_requested", identity.userId, now, `notification_${idSuffix}`);
      demoRepository.save(withBookingNotification(withBooking, notification));
      setBookingReference(reference);
      setMessage("");
    } catch {
      setMessage("We could not save this demo request in browser storage. Check storage settings and try again.");
    }
  }

  if (bookingReference) {
    return (
      <div className="booking-success" role="status">
        <span className="booking-success-icon"><CalendarDays size={18} /></span>
        <div><strong>Request submitted</strong><small>Reference {bookingReference} · simulated demo request</small></div>
        <Link href="/customer/bookings">View booking <ArrowRight size={14} /></Link>
      </div>
    );
  }

  if (role !== "customer") {
    return (
      <div className="booking-role-prompt">
        <p>Booking requests use synthetic demo data only.</p>
        <Link href="/demo">Enter the Customer demo role <ArrowRight size={15} /></Link>
        {message && <span role="alert">{message}</span>}
      </div>
    );
  }

  return (
    <form className="booking-request-form" onSubmit={submitRequest}>
      <label>
        <span>Preferred date</span>
        <input type="date" required min={new Date().toISOString().slice(0, 10)} value={requestedDate} onChange={(event) => setRequestedDate(event.target.value)} />
      </label>
      <label>
        <span>Service notes <small>(optional)</small></span>
        <textarea maxLength={500} rows={3} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Share helpful details for the provider." />
      </label>
      {message && <p className="form-error" role="alert">{message}</p>}
      <button className="booking-submit" type="submit">Request this service <ArrowRight size={15} /></button>
      <small className="booking-form-disclaimer">No payment is taken. Checkout is simulated in this demonstration.</small>
    </form>
  );
}
