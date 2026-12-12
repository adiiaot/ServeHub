"use client";

import { useMemo } from "react";
import { Activity, BriefcaseBusiness, CalendarDays, CircleDollarSign, UsersRound } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useReducedMotion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAdminMetrics, getCustomerMetrics, getProviderMetrics } from "@/modules/transactions/analytics";
import { formatMoney } from "@/lib/money";
import { useDemoData } from "@/hooks/use-demo-data";
import { useDemoSession } from "@/hooks/use-demo-session";
import type { DemoDataset, Transaction, UserRole } from "@/types/domain";

type Metric = { label: string; value: string; note: string; icon: typeof Activity };

function MetricCard({ metric }: { metric: Metric }) {
  const Icon = metric.icon;
  return (
    <Card className="metric-card">
      <CardHeader><div className="metric-card-top"><CardTitle>{metric.label}</CardTitle><span><Icon size={16} /></span></div></CardHeader>
      <CardContent><strong>{metric.value}</strong><small>{metric.note}</small></CardContent>
    </Card>
  );
}

function recentForRole(dataset: DemoDataset, role: UserRole, userId: string): Transaction[] {
  const relatedBookingIds = new Set(dataset.bookings.filter((booking) => {
    if (role === "customer") return booking.customerId === userId;
    const provider = dataset.providers.find((item) => item.userId === userId);
    return role === "provider" && booking.providerId === provider?.id;
  }).map((booking) => booking.id));

  return dataset.transactions
    .filter((transaction) => role === "admin" || relatedBookingIds.has(transaction.bookingId))
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt))
    .slice(0, 5);
}

function makeBookingChart(dataset: DemoDataset) {
  const counts = new Map<string, number>();
  for (const booking of dataset.bookings) {
    const day = booking.createdAt.slice(0, 10);
    counts.set(day, (counts.get(day) ?? 0) + 1);
  }
  return [...counts].sort(([left], [right]) => left.localeCompare(right)).map(([day, bookings]) => ({ day: day.slice(5), bookings }));
}

function makeRevenueChart(dataset: DemoDataset) {
  const revenue = new Map<string, number>();
  for (const transaction of dataset.transactions) {
    if (transaction.status !== "successful" || !transaction.simulated) continue;
    const day = (transaction.completedAt ?? transaction.createdAt).slice(0, 10);
    revenue.set(day, (revenue.get(day) ?? 0) + transaction.platformFeeMinor);
  }
  return [...revenue].sort(([left], [right]) => left.localeCompare(right)).map(([day, minor]) => ({ day: day.slice(5), revenue: minor }));
}

export function OverviewDashboard({ role }: { role: UserRole }) {
  const dataset: DemoDataset = useDemoData();
  const userId = useDemoSession().identity?.userId ?? "";
  const reduceMotion = useReducedMotion();

  const metrics = useMemo<Metric[]>(() => {
    if (role === "admin") {
      const data = getAdminMetrics(dataset);
      return [
        { label: "Customers", value: String(data.totalCustomers), note: "Synthetic demo accounts", icon: UsersRound },
        { label: "Providers", value: String(data.totalProviders), note: "Sample provider profiles", icon: BriefcaseBusiness },
        { label: "Bookings", value: String(data.totalBookings), note: `${data.pendingBookings} pending requests`, icon: CalendarDays },
        { label: "Platform revenue", value: formatMoney(data.platformRevenueMinor, "NGN"), note: "Successful simulated transactions", icon: CircleDollarSign },
      ];
    }
    if (role === "provider") {
      const provider = dataset.providers.find((item) => item.userId === userId);
      const data = getProviderMetrics(dataset, provider?.id ?? "");
      return [
        { label: "Active listings", value: String(data.totalListings), note: "Sample services", icon: BriefcaseBusiness },
        { label: "Bookings", value: String(data.totalBookings), note: `${data.pendingRequests} pending requests`, icon: CalendarDays },
        { label: "Completed services", value: String(data.completedServices), note: "From demo booking records", icon: Activity },
        { label: "Net earnings", value: formatMoney(data.netEarningsMinor, "NGN"), note: "Successful simulated transactions", icon: CircleDollarSign },
      ];
    }
    const data = getCustomerMetrics(dataset, userId);
    return [
      { label: "Active bookings", value: String(data.activeBookings), note: "Across your demo requests", icon: CalendarDays },
      { label: "Completed bookings", value: String(data.completedBookings), note: "From demo booking records", icon: Activity },
      { label: "Total spending", value: formatMoney(data.totalSpendingMinor, "NGN"), note: "Successful simulated transactions", icon: CircleDollarSign },
      { label: "Marketplace", value: String(dataset.categories.filter((item) => item.isActive).length), note: "Configurable service areas", icon: BriefcaseBusiness },
    ];
  }, [dataset, role, userId]);

  const recent = recentForRole(dataset, role, userId);

  return (
    <div className="dashboard-stack" data-tour={role === "customer" ? "customer-overview" : role === "provider" ? "provider-overview" : "admin-overview"}>
      <div className="metric-grid">{metrics.map((metric) => <MetricCard key={metric.label} metric={metric} />)}</div>

      {role === "admin" && (
        <div className="dashboard-chart-grid">
          <Card className="dashboard-chart-card">
            <CardHeader><CardTitle>Booking activity</CardTitle></CardHeader>
            <CardContent><div className="chart-wrap">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={makeBookingChart(dataset)} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                  <CartesianGrid vertical={false} stroke="#ebebeb" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#717171", fontSize: 11 }} />
                  <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: "#717171", fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="bookings" fill="#ff385c" radius={[5, 5, 0, 0]} isAnimationActive={!reduceMotion} />
                </BarChart>
              </ResponsiveContainer>
            </div></CardContent>
          </Card>
          <Card className="dashboard-chart-card">
            <CardHeader><CardTitle>Platform fee revenue</CardTitle></CardHeader>
            <CardContent><div className="chart-wrap">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={makeRevenueChart(dataset)} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                  <defs><linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#e00b41" stopOpacity={0.24} /><stop offset="100%" stopColor="#e00b41" stopOpacity={0.02} /></linearGradient></defs>
                  <CartesianGrid vertical={false} stroke="#ebebeb" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#717171", fontSize: 11 }} />
                  <YAxis width={72} axisLine={false} tickLine={false} tick={{ fill: "#717171", fontSize: 11 }} tickFormatter={(value: number) => formatMoney(value, "NGN")} />
                  <Tooltip formatter={(value) => formatMoney(Number(value), "NGN")} />
                  <Area type="monotone" dataKey="revenue" stroke="#ff385c" strokeWidth={2} fill="url(#revenueFill)" isAnimationActive={!reduceMotion} />
                </AreaChart>
              </ResponsiveContainer>
            </div></CardContent>
          </Card>
        </div>
      )}

      <Card className="activity-card">
        <CardHeader><div className="activity-heading"><CardTitle>Recent transactions</CardTitle><Badge variant="warning">Simulated</Badge></div></CardHeader>
        <CardContent>
          {recent.length ? (
            <div className="activity-list">
              {recent.map((transaction) => (
                <div className="activity-row" key={transaction.id}>
                  <div><strong>{transaction.reference}</strong><small>{new Date(transaction.createdAt).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" })}</small></div>
                  <Badge variant={transaction.status === "successful" ? "positive" : transaction.status === "failed" ? "danger" : "neutral"}>{transaction.status}</Badge>
                  <strong>{formatMoney(transaction.customerTotalMinor, transaction.currency)}</strong>
                </div>
              ))}
            </div>
          ) : <p className="empty-activity">No transaction records for this demo role yet.</p>}
        </CardContent>
      </Card>
      <p className="dashboard-disclaimer">All totals are derived from synthetic local demo records. No real money is charged or settled.</p>
    </div>
  );
}
