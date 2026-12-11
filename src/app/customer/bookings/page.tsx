import type { Metadata } from "next";
import { CustomerBookings } from "@/components/dashboard/customer-bookings";
import { WorkspacePage } from "@/components/dashboard/workspace-page";

export const metadata: Metadata = { title: "Customer bookings" };

export default function CustomerBookingsPage() {
  return <WorkspacePage role="customer" title="Your bookings" description="Track requests, simulated checkout, and completed service records."><CustomerBookings /></WorkspacePage>;
}
