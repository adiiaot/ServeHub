import type { Metadata } from "next";
import { AdminFeeSettings } from "@/components/dashboard/admin-fee-settings";
import { WorkspacePage } from "@/components/dashboard/workspace-page";

export const metadata: Metadata = { title: "Fee settings" };

export default function AdminSettingsPage() {
  return <WorkspacePage role="admin" title="Service charge settings" description="Set the fee model for future simulated checkouts."><AdminFeeSettings /></WorkspacePage>;
}
