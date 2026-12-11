import type { Metadata } from "next";
import { ProviderBookings } from "@/components/dashboard/provider-bookings";
import { WorkspacePage } from "@/components/dashboard/workspace-page";

export const metadata: Metadata = { title: "Provider booking requests" };

export default function ProviderBookingsPage() {
  return <WorkspacePage role="provider" title="Booking requests" description="Accept or decline requests, then update confirmed work through valid status transitions."><ProviderBookings /></WorkspacePage>;
}
