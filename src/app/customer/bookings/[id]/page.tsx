import type { Metadata } from "next";
import { CustomerBookings } from "@/components/dashboard/customer-bookings";
import { WorkspacePage } from "@/components/dashboard/workspace-page";

type CustomerBookingDetailProps = Readonly<{ params: Promise<{ id: string }> }>;

export const metadata: Metadata = { title: "Booking details" };

export default async function CustomerBookingDetailPage({ params }: CustomerBookingDetailProps) {
  const { id } = await params;
  return <WorkspacePage role="customer" title="Booking details" description="Review the status and simulated payment details for this booking."><CustomerBookings bookingId={id} /></WorkspacePage>;
}
