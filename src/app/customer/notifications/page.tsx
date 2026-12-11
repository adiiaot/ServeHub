import type { Metadata } from "next";
import { NotificationsCenter } from "@/components/dashboard/notifications-center";
import { WorkspacePage } from "@/components/dashboard/workspace-page";

export const metadata: Metadata = { title: "Notifications" };

export default function CustomerNotificationsPage() {
  return <WorkspacePage role="customer" title="Notifications" description="Recent booking and transaction updates for this demo account."><NotificationsCenter /></WorkspacePage>;
}
