import type { Metadata } from "next";
import { ProviderListingForm } from "@/components/dashboard/provider-listing-form";
import { WorkspacePage } from "@/components/dashboard/workspace-page";

export const metadata: Metadata = { title: "Create service listing" };

export default function NewProviderServicePage() {
  return <WorkspacePage role="provider" title="Create a service listing" description="Add a synthetic listing to this provider's local browser demo data."><ProviderListingForm /></WorkspacePage>;
}
