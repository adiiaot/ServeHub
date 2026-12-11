import type { Metadata } from "next";
import { ServiceDetail } from "@/components/marketplace/service-detail";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";
import { seedDemoDataset } from "@/data/seed";

type ServicePageProps = Readonly<{ params: Promise<{ id: string }> }>;

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { id } = await params;
  const listing = seedDemoDataset.listings.find((item) => item.id === id);
  return { title: listing?.title ?? "Service details" };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { id } = await params;
  return (
    <main>
      <PublicHeader />
      <ServiceDetail id={id} />
      <PublicFooter />
    </main>
  );
}
