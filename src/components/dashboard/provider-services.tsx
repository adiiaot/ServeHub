"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, Pencil, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { BrowserDemoSessionStore } from "@/modules/authentication/demo-auth";
import { demoRepository } from "@/modules/marketplace/repository";
import { formatMoney } from "@/lib/money";
import { useDemoData } from "@/hooks/use-demo-data";
import { useDemoSession } from "@/hooks/use-demo-session";
import { setServiceListingActive } from "@/modules/marketplace/listings";

export function ProviderServices() {
  const dataset = useDemoData();
  const session = useDemoSession();
  const providerUserId = session.identity?.role === "provider" ? session.identity.userId : "";
  const [message, setMessage] = useState("");

  const provider = dataset.providers.find((item) => item.userId === providerUserId);
  const listings = dataset.listings.filter((item) => item.providerId === provider?.id);

  function toggleListing(listingId: string, isActive: boolean) {
    try {
      const current = demoRepository.read();
      const identity = new BrowserDemoSessionStore().read();
      const activeProvider = current.providers.find((item) => item.userId === identity?.userId);
      if (identity?.role !== "provider" || !activeProvider) throw new Error("Provider demo role required.");
      demoRepository.save(setServiceListingActive(current, activeProvider.id, listingId, isActive, new Date().toISOString()));
      setMessage("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Listing change could not be saved.");
    }
  }

  function toggleAvailability() {
    try {
      const current = demoRepository.read();
      const identity = new BrowserDemoSessionStore().read();
      const activeProvider = current.providers.find((item) => item.userId === identity?.userId);
      if (identity?.role !== "provider" || !activeProvider) throw new Error("Provider demo role required.");
      demoRepository.save({
        ...current,
        providers: current.providers.map((item) => item.id === activeProvider.id ? { ...item, isAvailable: !item.isAvailable } : item),
      });
      setMessage("");
    } catch {
      setMessage("Availability could not be changed in this browser demo.");
    }
  }

  return listings.length ? (
    <div className="provider-service-list" data-tour="provider-services">
      <div className="provider-service-toolbar"><span>Changes persist in this browser demo only.</span><div>{provider && <button className="quiet-action" type="button" onClick={toggleAvailability}>{provider.isAvailable ? "Pause requests" : "Accept requests"}</button>}<Link className="primary-action" href="/provider/services/new"><Plus size={14} /> Add service</Link></div></div>
      {message && <p className="form-error" role="alert">{message}</p>}
      {listings.map((listing) => {
        const category = dataset.categories.find((item) => item.id === listing.categoryId);
        return (
          <Card className="provider-service-row" key={listing.id}>
            <div className="provider-service-image"><Image src={listing.imageAsset} alt={category?.imageAlt ?? "Synthetic service category"} fill sizes="100px" /></div>
            <div className="provider-service-copy"><span>{category?.name ?? "Service category"}</span><h2>{listing.title}</h2><p>{listing.pricingUnit} · {formatMoney(listing.priceMinor, listing.currency)}</p></div>
            <span className={`listing-state ${listing.isActive ? "active" : "inactive"}`}>{listing.isActive ? "Active" : "Inactive"}</span>
            <div className="provider-service-actions">
              <Link href={`/provider/services/${listing.id}/edit`} className="listing-edit-link"><Pencil size={13} /><span className="sr-only">Edit {listing.title}</span></Link>
              <button type="button" className="quiet-action" onClick={() => toggleListing(listing.id, !listing.isActive)}>{listing.isActive ? "Deactivate" : "Activate"}</button>
              {listing.isActive && <Link href={`/services/${listing.id}`} aria-label={`View ${listing.title}`}><ArrowRight size={17} /></Link>}
            </div>
          </Card>
        );
      })}
    </div>
  ) : (
    <Card className="workspace-empty" data-tour="provider-services"><BriefcaseBusiness size={22} /><h2>No services yet</h2><p>Create a synthetic service listing to make it available in this browser&apos;s marketplace demo.</p><Link className="primary-action" href="/provider/services/new"><Plus size={14} /> Add service</Link></Card>
  );
}
