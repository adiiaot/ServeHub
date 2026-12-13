"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useDemoData } from "@/hooks/use-demo-data";

export function ProviderShowcase() {
  const dataset = useDemoData();
  const activeCategoryIds = new Set(dataset.categories.filter((category) => category.isActive).map((category) => category.id));

  return (
    <div className="provider-grid" data-reveal-stagger="true">
      {dataset.providers.filter((provider) => dataset.users.some((user) => user.id === provider.userId && user.isActive)).map((provider) => {
        const user = dataset.users.find((item) => item.id === provider.userId);
        const listingCount = dataset.listings.filter((listing) => listing.providerId === provider.id && listing.isActive && activeCategoryIds.has(listing.categoryId)).length;
        return (
          <Link className="provider-card" data-reveal="true" href={`/providers/${provider.id}`} key={provider.id}>
            <div className="provider-card-top">
              <div className="provider-avatar-wrap">
                {provider.avatarAsset ? (
                  <Image src={provider.avatarAsset} alt="Illustrative portrait for a synthetic demo provider profile" fill sizes="56px" className="provider-avatar" />
                ) : <span className="provider-initials" aria-hidden="true">{provider.businessName.slice(0, 1)}</span>}
              </div>
              <span className="provider-profile-tag">DEMO PROFILE</span>
            </div>
            <div className="provider-showcase-state"><Badge variant={provider.isAvailable ? "positive" : "neutral"}>{provider.isAvailable ? "Taking demo requests" : "Paused"}</Badge></div>
            <h3>{provider.businessName}</h3>
                <p>{provider.summary}</p>
                <div className="provider-card-foot">
              <span>{user?.displayName ?? "Sample provider"} · {listingCount} sample {listingCount === 1 ? "service" : "services"}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
