"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowLeft, Save } from "lucide-react";
import { BrowserDemoSessionStore } from "@/modules/authentication/demo-auth";
import { demoRepository } from "@/modules/marketplace/repository";
import { createServiceListing, type PricingUnit, updateServiceListing } from "@/modules/marketplace/listings";
import { parseMoneyToMinor } from "@/lib/money";
import type { ServiceListing } from "@/types/domain";
import { useDemoData } from "@/hooks/use-demo-data";
import { useDemoSession } from "@/hooks/use-demo-session";

export function ProviderListingForm({ listingId }: { listingId?: string }) {
  const dataset = useDemoData();
  const session = useDemoSession();
  const identity = session.identity;
  const provider = identity?.role === "provider" ? dataset.providers.find((item) => item.userId === identity.userId) : undefined;
  const listing = listingId ? dataset.listings.find((item) => item.id === listingId && item.providerId === provider?.id) : undefined;

  if (!session.ready) return <div className="workspace-loading">Loading provider demo data…</div>;
  if (!provider) return <p className="form-error" role="alert">Enter the Service Provider demo role to manage listings.</p>;
  if (listingId && !listing) return <p className="form-error" role="alert">This listing is not owned by the active provider.</p>;

  return <ListingEditor key={listing?.id ?? "new-listing"} dataset={dataset} providerId={provider.id} listing={listing} />;
}

function ListingEditor({ dataset, providerId, listing }: { dataset: ReturnType<typeof useDemoData>; providerId: string; listing?: ServiceListing }) {
  const listingId = listing?.id;
  const [title, setTitle] = useState(listing?.title ?? "");
  const [description, setDescription] = useState(listing?.description ?? "");
  const [categoryId, setCategoryId] = useState(listing?.categoryId ?? "");
  const [price, setPrice] = useState(listing ? `${Math.floor(listing.priceMinor / 100)}.${String(listing.priceMinor % 100).padStart(2, "0")}` : "");
  const [pricingUnit, setPricingUnit] = useState<PricingUnit>((listing?.pricingUnit as PricingUnit) ?? "per visit");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [complete, setComplete] = useState(false);
  const activeCategories = dataset.categories.filter((category) => category.isActive);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const identity = new BrowserDemoSessionStore().read();
    const current = demoRepository.read();
    const currentProvider = current.providers.find((item) => item.id === providerId);
    const priceMinor = parseMoneyToMinor(price, current.feeConfiguration.currency);
    if (identity?.role !== "provider" || !currentProvider) {
      setError("Enter the Service Provider demo role before creating a listing.");
      return;
    }
    if (priceMinor === undefined || priceMinor <= 0 || !categoryId) {
      setError("Choose an active category and enter a price greater than zero.");
      return;
    }

    try {
      const now = new Date().toISOString();
      if (listingId) {
        const updated = updateServiceListing(current, currentProvider.id, listingId, { title, description, categoryId, priceMinor, pricingUnit }, now);
        demoRepository.save({ ...current, listings: current.listings.map((item) => item.id === updated.id ? updated : item) });
      } else {
        const created = createServiceListing(current, currentProvider.id, { title, description, categoryId, priceMinor, pricingUnit }, `listing_${crypto.randomUUID().replaceAll("-", "")}`, now);
        demoRepository.save({ ...current, listings: [created, ...current.listings] });
      }
      setComplete(true);
      setMessage(listingId ? "Your synthetic demo listing changes are saved in this browser." : "Your synthetic demo listing is now active in this browser marketplace.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Listing could not be saved.");
    }
  }

  if (complete) return <div className="listing-created" role="status"><strong>{listingId ? "Listing updated" : "Listing created"}</strong><p>{message}</p><Link className="primary-action" href="/provider/services">View your services <ArrowLeft size={14} /></Link></div>;

  return (
    <form className="listing-editor" onSubmit={submit}>
      <label><span>Service title</span><input required minLength={3} maxLength={100} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Example: Electrical safety inspection" /></label>
      <label><span>Description</span><textarea required minLength={12} maxLength={1000} rows={5} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Describe the sample service and what a customer can expect." /></label>
      <div className="listing-editor-grid">
        <label><span>Service category</span><select required value={categoryId} onChange={(event) => setCategoryId(event.target.value)}><option value="">Choose a category</option>{activeCategories.map((category) => <option value={category.id} key={category.id}>{category.name}</option>)}</select></label>
        <label><span>Price (NGN)</span><input required inputMode="decimal" value={price} onChange={(event) => setPrice(event.target.value)} placeholder="1250.00" /></label>
        <label><span>Pricing unit</span><select value={pricingUnit} onChange={(event) => setPricingUnit(event.target.value as PricingUnit)}><option value="per visit">Per visit</option><option value="per session">Per session</option><option value="per day">Per day</option><option value="per project">Per project</option></select></label>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <p className="listing-editor-note">The listing uses its category&apos;s curated local photograph. No image upload or external image URL is accepted in this demo.</p>
      <button type="submit" className="primary-action"><Save size={14} /> {listingId ? "Save listing changes" : "Create listing"}</button>
    </form>
  );
}
