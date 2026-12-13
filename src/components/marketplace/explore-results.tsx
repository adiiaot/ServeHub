"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { searchListings } from "@/modules/marketplace/search";
import { formatMoney } from "@/lib/money";
import type { DemoDataset } from "@/types/domain";
import { useDemoData } from "@/hooks/use-demo-data";

type ExploreResultsProps = Readonly<{ query: string; categorySlug?: string; sort: "recommended" | "price_asc" | "price_desc" }>;

export function ExploreResults({ query, categorySlug, sort }: ExploreResultsProps) {
  const dataset: DemoDataset = useDemoData();

  const results = useMemo(() => searchListings(dataset, { query, categorySlug, sort }), [dataset, query, categorySlug, sort]);

  return (
    <>
      <div className="results-heading" data-reveal="true">
        <div><strong>{results.length} example {results.length === 1 ? "service" : "services"}</strong>{query && <span> matching “{query}”</span>}</div>
        {(query || categorySlug || sort !== "recommended") && <Link href="/explore">Clear filters</Link>}
      </div>
      {results.length ? (
        <div className="service-grid" data-reveal-stagger="true">
          {results.map(({ listing, category, provider }) => (
            <Link className="service-card" data-reveal="true" href={`/services/${listing.id}`} key={listing.id}>
              <div className="service-image-wrap">
                <Image src={listing.imageAsset} alt={category.imageAlt} fill sizes="(max-width: 620px) 100vw, (max-width: 900px) 48vw, 32vw" className="service-image" />
                <span className="service-category-badge">{category.name}</span>
              </div>
              <div className="service-card-body">
                <div className="service-provider-line"><span>{provider.businessName} · demo</span><Badge variant={provider.isAvailable ? "positive" : "neutral"}>{provider.isAvailable ? "Taking requests" : "Paused"}</Badge></div>
                <h2>{listing.title}</h2>
                <p>{listing.description}</p>
                <div className="service-card-meta"><span>{listing.locationLabel}</span><span>{formatMoney(listing.priceMinor, listing.currency)} <small>{listing.pricingUnit}</small></span></div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="empty-results" data-reveal="true"><span className="empty-results-mark"><ArrowRight size={20} /></span><h2>No sample services match those filters.</h2><p>Try a shorter search or browse all current active demo listings.</p><Link className="text-link" href="/explore">Show all services <ArrowRight size={16} /></Link></div>
      )}
    </>
  );
}
