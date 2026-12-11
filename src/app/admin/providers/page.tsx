import type { Metadata } from "next";
import { AdminProviders } from "@/components/dashboard/admin-directories";
import { WorkspacePage } from "@/components/dashboard/workspace-page";

export const metadata: Metadata = { title: "Demo providers" };

export default function AdminProvidersPage() {
  return <WorkspacePage role="admin" title="Providers" description="Review illustrative provider profiles and sample listings."><AdminProviders /></WorkspacePage>;
}
