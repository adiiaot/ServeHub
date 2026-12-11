import type { Metadata } from "next";
import { AdminCategories } from "@/components/dashboard/admin-categories";
import { WorkspacePage } from "@/components/dashboard/workspace-page";

export const metadata: Metadata = { title: "Service categories" };

export default function AdminCategoriesPage() {
  return <WorkspacePage role="admin" title="Categories" description="Enable or disable category records in this browser's demo data."><AdminCategories /></WorkspacePage>;
}
