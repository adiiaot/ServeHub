import type { Metadata } from "next";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";
import { seedDemoDataset } from "@/data/seed";
import { ProviderProfile } from "@/components/marketplace/provider-profile";

type ProviderPageProps = Readonly<{ params: Promise<{ id: string }> }>;

export async function generateMetadata({ params }: ProviderPageProps): Promise<Metadata> {
  const { id } = await params;
  const provider = seedDemoDataset.providers.find((item) => item.id === id);
  return { title: provider?.businessName ?? "Provider profile" };
}

export default async function ProviderProfilePage({ params }: ProviderPageProps) {
  const { id } = await params;
  return (
    <main>
      <PublicHeader />
      <ProviderProfile id={id} />
      <PublicFooter />
    </main>
  );
}
