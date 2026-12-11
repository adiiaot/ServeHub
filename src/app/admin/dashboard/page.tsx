import type { Metadata } from "next";
import { OverviewDashboard } from "@/components/dashboard/overview-dashboard";
import { WorkspacePage } from "@/components/dashboard/workspace-page";

export const metadata: Metadata = { title: "Administration overview" };

export default function AdminDashboardPage() {
  return (
    <WorkspacePage role="admin" title="Marketplace overview." description="Monitor synthetic demonstration records and simulated platform revenue.">
      <OverviewDashboard role="admin" />
    </WorkspacePage>
  );
}
