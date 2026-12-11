import type { DemoDataset, ServiceCategory, ServiceListing, ProviderProfile } from "@/types/domain";

export interface SearchFilters {
  query: string;
  categorySlug?: string;
  sort: "recommended" | "price_asc" | "price_desc";
}

export interface ListingSearchResult {
  listing: ServiceListing;
  category: ServiceCategory;
  provider: ProviderProfile;
}

/** Trims and bounds untrusted query input before it is used for local search. */
export function normalizeSearchQuery(value: unknown): string {
  return typeof value === "string" ? value.trim().slice(0, 100) : "";
}

export function normalizeCategorySlug(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const slug = value.trim().toLowerCase();
  return /^[a-z0-9-]{1,60}$/.test(slug) ? slug : undefined;
}

export function normalizeSearchSort(value: unknown): SearchFilters["sort"] {
  return value === "price_asc" || value === "price_desc" ? value : "recommended";
}

/** Searches only active seed/repository listings and returns their category/provider context. */
export function searchListings(dataset: DemoDataset, filters: SearchFilters): ListingSearchResult[] {
  const categoryById = new Map(dataset.categories.map((category) => [category.id, category]));
  const providerById = new Map(dataset.providers.map((provider) => [provider.id, provider]));
  const providerAccountById = new Map(dataset.users.filter((user) => user.role === "provider").map((user) => [user.id, user]));
  const terms = normalizeSearchQuery(filters.query).toLocaleLowerCase().split(/\s+/).filter(Boolean);

  const results = dataset.listings.flatMap((listing) => {
    if (!listing.isActive) return [];
    const category = categoryById.get(listing.categoryId);
    const provider = providerById.get(listing.providerId);
    const providerAccount = provider && providerAccountById.get(provider.userId);
    if (!category || !category.isActive || !provider || !providerAccount?.isActive) return [];
    if (filters.categorySlug && category.slug !== filters.categorySlug) return [];

    const searchable = [listing.title, listing.description, category.name, provider.businessName, provider.locationLabel]
      .join(" ")
      .toLocaleLowerCase();
    if (terms.some((term) => !searchable.includes(term))) return [];
    return [{ listing, category, provider }];
  });

  if (filters.sort === "price_asc") results.sort((left, right) => left.listing.priceMinor - right.listing.priceMinor);
  if (filters.sort === "price_desc") results.sort((left, right) => right.listing.priceMinor - left.listing.priceMinor);
  return results;
}
