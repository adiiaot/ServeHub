import type { Metadata } from "next";
import { NotificationsCenter } from "@/components/dashboard/notifications-center";
import { WorkspacePage } from "@/components/dashboard/workspace-page";

export const metadata: Metadata = { title: "Notifications" };

export default function ProviderNotificationsPage() {
  return <WorkspacePage role="provider" title="Notifications" description="Recent requests and service updates for this demo account."><NotificationsCenter /></WorkspacePage>;
}
