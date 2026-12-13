"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BookingRequestForm } from "@/components/marketplace/booking-request-form";
import { formatMoney } from "@/lib/money";
import { useDemoData } from "@/hooks/use-demo-data";

export function ServiceDetail({ id }: { id: string }) {
  const dataset = useDemoData();

  const listing = dataset.listings.find((item) => item.id === id && item.isActive);
  const category = listing && dataset.categories.find((item) => item.id === listing.categoryId && item.isActive);
  const provider = listing && dataset.providers.find((item) => item.id === listing.providerId);
  if (!listing || !category || !provider) {
    return <div className="workspace-empty shell"><h1>Service not available</h1><p>This sample listing is unavailable in the current demo data.</p><Link className="text-link" href="/explore">Back to services <ArrowRight size={15} /></Link></div>;
  }

  return (
    <article className="detail-page shell" data-tour="customer-service">
      <Link className="back-link" href="/explore"><ArrowLeft size={15} /> Back to services</Link>
      <div className="detail-layout">
        <div className="detail-main">
          <div className="detail-image-wrap" data-reveal="true">
            <Image src={listing.imageAsset} alt={category.imageAlt} fill sizes="(max-width: 800px) 100vw, 65vw" className="detail-image" preload />
            <span className="service-category-badge">{category.name}</span>
          </div>
          <div className="detail-copy" data-reveal="true">
            <p className="eyebrow muted-eyebrow">Synthetic example listing</p>
            <h1 className="page-title">{listing.title}</h1>
            <p className="detail-description">{listing.description}</p>
            <div className="detail-meta">
              <span><MapPin size={15} /> {listing.locationLabel}</span>
              <span>{listing.pricingUnit}</span>
            </div>
            <section className="provider-detail-card" aria-labelledby="provider-heading">
              <div className="provider-avatar-wrap">
                {provider.avatarAsset ? (
                  <Image src={provider.avatarAsset} alt="Illustrative portrait for a synthetic demo provider profile" fill sizes="52px" className="provider-avatar" />
                ) : <span className="provider-initials" aria-hidden="true">{provider.businessName.slice(0, 1)}</span>}
              </div>
              <div>
                <p className="eyebrow muted-eyebrow">Demo provider · synthetic profile</p>
                <h2 id="provider-heading">{provider.businessName}</h2>
                <p>{provider.summary}</p>
                <Badge variant={provider.isAvailable ? "positive" : "neutral"}>{provider.isAvailable ? "Accepting demo requests" : "Requests paused"}</Badge>
              </div>
              <Link className="provider-detail-link" href={`/providers/${provider.id}`} aria-label={`View ${provider.businessName} profile`}><ArrowRight size={17} /></Link>
            </section>
            <p className="demo-disclaimer">This is a fictional example listing for demonstration. Provider verification and availability are not represented as real-world checks.</p>
          </div>
        </div>

        <aside className="price-panel" aria-label="Example service price" data-reveal="true">
          <span className="eyebrow muted-eyebrow">Example price</span>
          <p className="detail-price">{formatMoney(listing.priceMinor, listing.currency)}<small> / {listing.pricingUnit}</small></p>
          <p>Final checkout totals depend on the administrator-configured service charge. Payments in this demonstration are simulated.</p>
          <div data-tour="customer-booking-request"><BookingRequestForm listing={listing} /></div>
          <Link className="price-panel-link" href="/explore">Continue exploring <ArrowRight size={15} /></Link>
        </aside>
      </div>
    </article>
  );
}
