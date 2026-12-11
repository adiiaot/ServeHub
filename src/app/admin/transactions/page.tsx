import type { Metadata } from "next";
import { TransactionList } from "@/components/dashboard/transaction-list";
import { WorkspacePage } from "@/components/dashboard/workspace-page";

export const metadata: Metadata = { title: "Marketplace transactions" };

export default function AdminTransactionsPage() {
  return <WorkspacePage role="admin" title="Transactions" description="Inspect simulated checkout records and their saved fee breakdowns."><TransactionList role="admin" /></WorkspacePage>;
}
