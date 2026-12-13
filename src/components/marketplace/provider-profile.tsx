"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useDemoData } from "@/hooks/use-demo-data";

export function ProviderProfile({ id }: { id: string }) {
  const dataset = useDemoData();

  const provider = dataset.providers.find((item) => item.id === id);
  if (!provider) return <div className="workspace-empty shell"><h1>Provider profile not found</h1><p>This provider is not in the active demo data.</p><Link className="text-link" href="/explore">Back to services <ArrowRight size={15} /></Link></div>;

  const user = dataset.users.find((item) => item.id === provider.userId);
  if (!user?.isActive) return <div className="workspace-empty shell"><h1>Provider profile unavailable</h1><p>This provider account is not active in the current demo records.</p><Link className="text-link" href="/explore">Back to services <ArrowRight size={15} /></Link></div>;
  const categoryIds = new Set(dataset.categories.filter((category) => category.isActive).map((category) => category.id));
  const listings = dataset.listings.filter((listing) => listing.providerId === provider.id && listing.isActive && categoryIds.has(listing.categoryId));

  return (
    <section className="provider-page shell">
      <Link className="back-link" href="/explore"><ArrowLeft size={15} /> Back to services</Link>
      <div className="provider-profile-heading" data-reveal="true">
        <div className="provider-profile-avatar">
          {provider.avatarAsset ? <Image src={provider.avatarAsset} alt="Illustrative portrait for a synthetic demo provider profile" fill sizes="112px" className="provider-avatar" /> : <span className="provider-initials" aria-hidden="true">{provider.businessName.slice(0, 1)}</span>}
        </div>
        <div><p className="eyebrow muted-eyebrow">Synthetic demo provider · not a real-world verification</p><h1 className="page-title">{provider.businessName}</h1><p className="detail-meta"><MapPin size={15} /> {provider.locationLabel}</p><Badge variant={provider.isAvailable ? "positive" : "neutral"}>{provider.isAvailable ? "Accepting demo requests" : "Requests paused"}</Badge></div>
      </div>
      <p className="provider-summary" data-reveal="true">{provider.summary}</p>
      <div className="provider-listing-heading" data-reveal="true"><div><p className="eyebrow muted-eyebrow">Services</p><h2>Example listings</h2></div><span>{listings.length} synthetic {listings.length === 1 ? "listing" : "listings"}</span></div>
      {listings.length ? <div className="service-grid" data-reveal-stagger="true">
        {listings.map((listing) => {
          const category = dataset.categories.find((item) => item.id === listing.categoryId);
          if (!category) return null;
          return (
            <Link className="service-card" data-reveal="true" href={`/services/${listing.id}`} key={listing.id}>
              <div className="service-image-wrap"><Image src={listing.imageAsset} alt={category.imageAlt} fill sizes="(max-width: 620px) 100vw, (max-width: 900px) 48vw, 32vw" className="service-image" /><span className="service-category-badge">{category.name}</span></div>
              <div className="service-card-body"><span className="service-provider-line">{user?.displayName ?? provider.businessName} · example service</span><h2>{listing.title}</h2><p>{listing.description}</p><span className="provider-listing-link">View service details <ArrowRight size={14} /></span></div>
            </Link>
          );
        })}
      </div> : <div className="empty-results"><h2>No active example listings</h2><p>This provider currently has no listings in active categories.</p></div>}
      <p className="demo-disclaimer" data-reveal="true">All provider details and listings on this page are synthetic demonstration records.</p>
    </section>
  );
}
