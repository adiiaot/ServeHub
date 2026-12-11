import type { Metadata } from "next";
import { TransactionList } from "@/components/dashboard/transaction-list";
import { WorkspacePage } from "@/components/dashboard/workspace-page";

export const metadata: Metadata = { title: "Customer transactions" };

export default function CustomerTransactionsPage() {
  return <WorkspacePage role="customer" title="Transactions" description="Your successful and pending transactions are simulated demo records."><TransactionList role="customer" /></WorkspacePage>;
}
