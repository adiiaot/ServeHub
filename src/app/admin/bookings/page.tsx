import type { Metadata } from "next";
import { AdminBookings } from "@/components/dashboard/admin-bookings";
import { WorkspacePage } from "@/components/dashboard/workspace-page";

export const metadata: Metadata = { title: "Marketplace bookings" };

export default function AdminBookingsPage() {
  return <WorkspacePage role="admin" title="Bookings" description="Monitor booking status and cancel only records allowed by the lifecycle."><AdminBookings /></WorkspacePage>;
}
