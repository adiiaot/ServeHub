"use client";

import { Info, ReceiptText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { formatMoney } from "@/lib/money";
import type { UserRole } from "@/types/domain";
import { useDemoData } from "@/hooks/use-demo-data";
import { useDemoSession } from "@/hooks/use-demo-session";

export function TransactionList({ role }: { role: UserRole }) {
  const dataset = useDemoData();
  const userId = useDemoSession().identity?.userId ?? "";

  const providerId = dataset.providers.find((provider) => provider.userId === userId)?.id;
  const visible = dataset.transactions
    .map((transaction) => {
      const booking = dataset.bookings.find((item) => item.id === transaction.bookingId);
      const listing = booking && dataset.listings.find((item) => item.id === booking.listingId);
      return { transaction, booking, listing };
    })
    .filter(({ booking }) => {
      if (role === "admin") return true;
      if (!booking) return false;
      return role === "customer" ? booking.customerId === userId : booking.providerId === providerId;
    })
    .sort((left, right) => right.transaction.createdAt.localeCompare(left.transaction.createdAt));

  function feeSnapshotLabel(transaction: (typeof dataset.transactions)[number]) {
    const snapshot = transaction.feeConfigurationSnapshot;
    const fee = snapshot.rule.kind === "fixed"
      ? formatMoney(snapshot.rule.amountMinor, snapshot.currency)
      : `${Math.floor(snapshot.rule.basisPoints / 100)}.${String(snapshot.rule.basisPoints % 100).padStart(2, "0")}%`;
    return `${snapshot.model.replaceAll("_", " ")} · ${fee}`;
  }

  return (
    <Card className="records-card" data-tour={role === "customer" ? "customer-transactions" : role === "provider" ? "provider-earnings" : "admin-transactions"}>
      <CardHeader><div className="activity-heading"><CardTitle>Transaction history</CardTitle><Badge variant="warning">Simulated only</Badge></div></CardHeader>
      <CardContent>
        {visible.length ? (
          <div className="table-scroll">
            <table className="records-table">
              <thead><tr><th>Transaction</th><th>Service</th><th>Status</th>{role !== "customer" && <th>Service price</th>}{role !== "customer" && <th>Platform fee</th>}{role !== "customer" && <th>Provider earnings</th>}{role !== "provider" && <th>Customer total</th>}<th>Date</th></tr></thead>
              <tbody>
                {visible.map(({ transaction, booking, listing }) => {
                  return (
                    <tr key={transaction.id}>
                      <td><strong>{transaction.reference}</strong><small>{booking?.reference ?? "Unlinked demo booking"}</small><small>{feeSnapshotLabel(transaction)}</small></td>
                      <td>{listing?.title ?? "Service listing"}</td>
                      <td><StatusBadge status={transaction.status} /></td>
                      {role !== "customer" && <td>{formatMoney(transaction.servicePriceMinor, transaction.currency)}</td>}
                      {role !== "customer" && <td>{formatMoney(transaction.platformFeeMinor, transaction.currency)}</td>}
                      {role !== "customer" && <td>{formatMoney(transaction.providerEarningsMinor, transaction.currency)}</td>}
                      {role !== "provider" && <td>{formatMoney(transaction.customerTotalMinor, transaction.currency)}</td>}
                      <td>{new Date(transaction.createdAt).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" })}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="workspace-empty compact"><ReceiptText size={22} /><h2>No transactions yet</h2><p>Simulated transaction records will appear here after checkout.</p></div>
        )}
        <p className="dashboard-disclaimer"><Info size={12} /> These records are synthetic. No real payment, settlement, or refund is processed.</p>
      </CardContent>
    </Card>
  );
}
