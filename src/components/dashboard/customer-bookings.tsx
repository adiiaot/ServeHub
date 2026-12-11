"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, CircleCheck, CreditCard, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { BrowserDemoSessionStore } from "@/modules/authentication/demo-auth";
import { demoRepository } from "@/modules/marketplace/repository";
import { createBookingNotification, withBookingNotification } from "@/modules/notifications/events";
import { transitionBooking } from "@/modules/bookings/transitions";
import { beginSimulatedCheckout, settleSimulatedCheckout } from "@/modules/transactions/checkout";
import type { Booking, DemoDataset, DemoNotificationKind } from "@/types/domain";
import { formatMoney } from "@/lib/money";
import { useDemoData } from "@/hooks/use-demo-data";
import { useDemoSession } from "@/hooks/use-demo-session";

const notificationTitles: Record<DemoNotificationKind, string> = {
  booking_requested: "Booking request submitted",
  booking_accepted: "Provider accepted the request",
  booking_rejected: "Provider declined the request",
  booking_cancelled: "Booking cancelled",
  payment_started: "Simulated checkout started",
  payment_succeeded: "Simulated payment completed",
  payment_failed: "Simulated payment failed",
  service_started: "Service marked in progress",
  service_completed: "Service marked complete",
  review_received: "Review submitted",
  provider_approved: "Demo provider profile approved",
  provider_rejected: "Demo provider profile not approved",
};

export function CustomerBookings({ bookingId }: { bookingId?: string }) {
  const dataset: DemoDataset = useDemoData();
  const session = useDemoSession();
  const customerId = session.identity?.role === "customer" ? session.identity.userId : "";
  const [message, setMessage] = useState("");
  const [reviewDrafts, setReviewDrafts] = useState<Record<string, { rating: number; comment: string }>>({});

  function persist(next: DemoDataset) {
    try {
      demoRepository.save(next);
      setMessage("");
    } catch {
      setMessage("This change could not be saved in browser storage. Check storage settings and try again.");
    }
  }

  function updateBooking(booking: Booking, action: "customer_cancel") {
    try {
      const current = demoRepository.read();
      const identity = new BrowserDemoSessionStore().read();
      if (!identity || identity.role !== "customer") throw new Error("Customer demo session required.");
      const now = new Date().toISOString();
      const changed = transitionBooking(booking, action, { userId: identity.userId, role: "customer" }, now);
      const transactions = current.transactions.map((transaction) =>
        transaction.id === booking.transactionId && transaction.status === "pending"
          ? { ...transaction, status: "failed" as const, completedAt: now }
          : transaction,
      );
      const next = { ...current, bookings: current.bookings.map((item) => item.id === booking.id ? changed : item), transactions };
      const notification = createBookingNotification(current, changed, "booking_cancelled", identity.userId, now, `notification_${crypto.randomUUID().replaceAll("-", "")}`);
      persist(withBookingNotification(next, notification));
    } catch {
      setMessage("This booking cannot be cancelled from its current state.");
    }
  }

  function startCheckout(booking: Booking) {
    try {
      const current = demoRepository.read();
      const identity = new BrowserDemoSessionStore().read();
      if (!identity || identity.role !== "customer") throw new Error("Customer demo session required.");
      const id = crypto.randomUUID().replaceAll("-", "");
      const checkout = beginSimulatedCheckout(booking, identity.userId, current.feeConfiguration, {
        transactionId: `transaction_${id}`,
        reference: `SH-TX-${id.slice(0, 10).toUpperCase()}`,
        createdAt: new Date().toISOString(),
      });
      const next = { ...current, bookings: current.bookings.map((item) => item.id === booking.id ? checkout.booking : item), transactions: [checkout.transaction, ...current.transactions] };
      const notification = createBookingNotification(current, checkout.booking, "payment_started", identity.userId, checkout.transaction.createdAt, `notification_${crypto.randomUUID().replaceAll("-", "")}`, checkout.transaction.id);
      persist(withBookingNotification(next, notification));
    } catch {
      setMessage("Checkout could not start. Confirm that the provider accepted this booking and try again.");
    }
  }

  function resolvePayment(booking: Booking, outcome: "successful" | "failed") {
    try {
      const current = demoRepository.read();
      const identity = new BrowserDemoSessionStore().read();
      const transaction = current.transactions.find((item) => item.id === booking.transactionId);
      if (!identity || identity.role !== "customer" || !transaction) throw new Error("Pending checkout not found.");
      const now = new Date().toISOString();
      const settled = settleSimulatedCheckout(booking, transaction, identity.userId, outcome, now);
      const next = {
        ...current,
        bookings: current.bookings.map((item) => item.id === booking.id ? settled.booking : item),
        transactions: current.transactions.map((item) => item.id === transaction.id ? settled.transaction : item),
      };
      const kind = outcome === "successful" ? "payment_succeeded" : "payment_failed";
      const notification = createBookingNotification(current, settled.booking, kind, identity.userId, now, `notification_${crypto.randomUUID().replaceAll("-", "")}`, transaction.id);
      persist(withBookingNotification(next, notification));
    } catch {
      setMessage("This simulated payment is no longer available. Refresh the booking list and retry if appropriate.");
    }
  }

  function submitReview(event: FormEvent<HTMLFormElement>, booking: Booking) {
    event.preventDefault();
    try {
      const current = demoRepository.read();
      const identity = new BrowserDemoSessionStore().read();
      const existing = current.reviews.some((review) => review.bookingId === booking.id);
      if (!identity || identity.role !== "customer" || booking.status !== "completed" || existing) {
        throw new Error("Review is not available for this booking.");
      }
      const draft = reviewDrafts[booking.id] ?? { rating: 5, comment: "" };
      const review = {
        id: `review_${crypto.randomUUID().replaceAll("-", "")}`,
        bookingId: booking.id,
        customerId: identity.userId,
        providerId: booking.providerId,
        rating: draft.rating,
        comment: draft.comment.trim().slice(0, 500),
        createdAt: new Date().toISOString(),
      };
      const reviews = [...current.reviews, review];
      const providerReviews = reviews.filter((item) => item.providerId === booking.providerId);
      const rating = providerReviews.reduce((sum, item) => sum + item.rating, 0) / providerReviews.length;
      const providers = current.providers.map((provider) => provider.id === booking.providerId
        ? { ...provider, rating: Math.round(rating * 100) / 100, reviewCount: providerReviews.length }
        : provider,
      );
      const now = review.createdAt;
      const notification = createBookingNotification(current, booking, "review_received", identity.userId, now, `notification_${crypto.randomUUID().replaceAll("-", "")}`);
      persist(withBookingNotification({ ...current, reviews, providers }, notification));
    } catch {
      setMessage("This review could not be saved. Reviews are available once per completed booking.");
    }
  }

  const bookings = dataset.bookings
    .filter((booking) => booking.customerId === customerId && (!bookingId || booking.id === bookingId))
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt));

  return (
    <div className="booking-workspace" data-tour="customer-bookings">
      {message && <p className="form-error" role="alert">{message}</p>}
      {bookings.length ? bookings.map((booking) => {
        const listing = dataset.listings.find((item) => item.id === booking.listingId);
        const provider = dataset.providers.find((item) => item.id === booking.providerId);
        const pendingTransaction = dataset.transactions.find((item) => item.id === booking.transactionId && item.status === "pending");
        const alreadyReviewed = dataset.reviews.some((review) => review.bookingId === booking.id);
        const review = reviewDrafts[booking.id] ?? { rating: 5, comment: "" };
        const timeline = bookingId ? (dataset.notifications ?? [])
          .filter((notification) => notification.bookingId === booking.id && notification.targetUserIds.includes(customerId))
          .sort((left, right) => left.createdAt.localeCompare(right.createdAt)) : [];

        return (
          <Card className="booking-record" key={booking.id}>
            <div className="booking-record-main">
              <div className="booking-record-title">
                <div><p><Link className="booking-reference-link" href={`/customer/bookings/${booking.id}`}>{booking.reference}</Link></p><h2>{listing?.title ?? "Service listing"}</h2><span>{provider?.businessName ?? "Demo provider"}</span></div>
                <StatusBadge status={booking.status} />
              </div>
              <div className="booking-record-meta">
                <span><CalendarDays size={14} /> {new Date(booking.requestedDate).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" })}</span>
                <strong>{formatMoney(booking.servicePriceMinor, booking.currency)}</strong>
              </div>
              {booking.customerNotes && <p className="booking-notes">{booking.customerNotes}</p>}
              {bookingId && <div className="booking-timeline" aria-label="Booking activity history">
                <h3>Activity history</h3>
                {timeline.length ? timeline.map((item) => <div className="booking-timeline-item" key={item.id}>
                  <span className="booking-timeline-dot" aria-hidden="true" />
                  <div><strong>{notificationTitles[item.kind]}</strong><small>{new Date(item.createdAt).toLocaleString("en-NG", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" })}</small></div>
                </div>) : <p className="dashboard-disclaimer">No activity has been recorded for this booking yet.</p>}
              </div>}

              <div className="booking-actions">
                {(booking.status === "pending" || booking.status === "accepted" || booking.status === "awaiting_payment") && (
                  <button className="quiet-action" type="button" onClick={() => updateBooking(booking, "customer_cancel")}>Cancel eligible booking</button>
                )}
                {booking.status === "accepted" && <button className="primary-action" type="button" onClick={() => startCheckout(booking)}><CreditCard size={14} /> Begin simulated checkout</button>}
                {booking.status === "awaiting_payment" && pendingTransaction && (
                  <>
                    <span className="simulated-inline"><Badge variant="warning">Simulated payment</Badge></span>
                    <button className="primary-action" type="button" onClick={() => resolvePayment(booking, "successful")}><CircleCheck size={14} /> Simulate successful payment</button>
                    <button className="quiet-action" type="button" onClick={() => resolvePayment(booking, "failed")}>Simulate failed payment</button>
                  </>
                )}
                {booking.status === "completed" && !alreadyReviewed && (
                  <form className="review-form" onSubmit={(event) => submitReview(event, booking)}>
                    <label>Rating <select value={review.rating} onChange={(event) => setReviewDrafts((previous) => ({ ...previous, [booking.id]: { ...review, rating: Number(event.target.value) } }))}>
                      {[5, 4, 3, 2, 1].map((rating) => <option value={rating} key={rating}>{rating} stars</option>)}
                    </select></label>
                    <label className="review-comment-label"><span className="sr-only">Review comment</span><input maxLength={500} value={review.comment} onChange={(event) => setReviewDrafts((previous) => ({ ...previous, [booking.id]: { ...review, comment: event.target.value } }))} placeholder="Leave an optional note" /></label>
                    <button className="quiet-action" type="submit"><Star size={14} /> Submit review</button>
                  </form>
                )}
                {alreadyReviewed && <Badge variant="positive">Review submitted</Badge>}
              </div>
            </div>
            {listing && <Link className="booking-service-link" href={`/services/${listing.id}`}>Service details <ArrowRight size={14} /></Link>}
          </Card>
        );
      }) : (
        <Card className="workspace-empty"><CalendarDays size={23} /><h2>No bookings yet</h2><p>Explore sample services and send a synthetic request to start a marketplace journey.</p><Link className="text-link" href="/explore">Explore services <ArrowRight size={15} /></Link></Card>
      )}
    </div>
  );
}
