import type { Metadata } from "next";
import { ProviderListingForm } from "@/components/dashboard/provider-listing-form";
import { WorkspacePage } from "@/components/dashboard/workspace-page";

type EditServicePageProps = Readonly<{ params: Promise<{ id: string }> }>;

export async function generateMetadata({ params }: EditServicePageProps): Promise<Metadata> {
  const { id } = await params;
  return { title: `Edit service ${id}` };
}

export default async function EditProviderServicePage({ params }: EditServicePageProps) {
  const { id } = await params;
  return <WorkspacePage role="provider" title="Edit service listing" description="Update your synthetic listing record in this browser demo."><ProviderListingForm listingId={id} /></WorkspacePage>;
}
