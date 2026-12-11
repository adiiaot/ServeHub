import type { Metadata } from "next";
import { OverviewDashboard } from "@/components/dashboard/overview-dashboard";
import { TransactionList } from "@/components/dashboard/transaction-list";
import { WorkspacePage } from "@/components/dashboard/workspace-page";

export const metadata: Metadata = { title: "Provider earnings" };

export default function ProviderEarningsPage() {
  return <WorkspacePage role="provider" title="Earnings" description="Earnings are calculated from successful simulated transactions only."><OverviewDashboard role="provider" /><TransactionList role="provider" /></WorkspacePage>;
}
