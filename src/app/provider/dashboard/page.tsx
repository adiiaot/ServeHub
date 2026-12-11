import type { Metadata } from "next";
import { OverviewDashboard } from "@/components/dashboard/overview-dashboard";
import { WorkspacePage } from "@/components/dashboard/workspace-page";

export const metadata: Metadata = { title: "Provider overview" };

export default function ProviderDashboardPage() {
  return (
    <WorkspacePage role="provider" title="Your service work, at a glance." description="Review example requests and earnings from simulated marketplace records.">
      <OverviewDashboard role="provider" />
    </WorkspacePage>
  );
}
