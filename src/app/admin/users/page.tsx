import type { Metadata } from "next";
import { AdminUsers } from "@/components/dashboard/admin-directories";
import { WorkspacePage } from "@/components/dashboard/workspace-page";

export const metadata: Metadata = { title: "Demo users" };

export default function AdminUsersPage() {
  return <WorkspacePage role="admin" title="Demo users" description="Synthetic account records for the current browser demonstration."><AdminUsers /></WorkspacePage>;
}
