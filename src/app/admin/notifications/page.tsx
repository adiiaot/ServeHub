import type { Metadata } from "next";
import { NotificationsCenter } from "@/components/dashboard/notifications-center";
import { WorkspacePage } from "@/components/dashboard/workspace-page";

export const metadata: Metadata = { title: "Notifications" };

export default function AdminNotificationsPage() {
  return <WorkspacePage role="admin" title="Operational activity" description="Recent booking, payment, service, and review events in the synthetic marketplace."><NotificationsCenter /></WorkspacePage>;
}
