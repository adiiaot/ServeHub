import type { Metadata } from "next";
import { ProviderServices } from "@/components/dashboard/provider-services";
import { WorkspacePage } from "@/components/dashboard/workspace-page";

export const metadata: Metadata = { title: "Provider services" };

export default function ProviderServicesPage() {
  return <WorkspacePage role="provider" title="Your services" description="Illustrative listings associated with this synthetic provider profile."><ProviderServices /></WorkspacePage>;
}
