import type { Metadata } from "next";
import { OverviewDashboard } from "@/components/dashboard/overview-dashboard";
import { WorkspacePage } from "@/components/dashboard/workspace-page";

export const metadata: Metadata = { title: "Customer overview" };

export default function CustomerDashboardPage() {
  return (
    <WorkspacePage role="customer" title="Your marketplace, at a glance." description="Keep track of your requests and simulated transactions.">
      <OverviewDashboard role="customer" />
    </WorkspacePage>
  );
}
