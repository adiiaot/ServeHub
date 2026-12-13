import type { Metadata } from "next";
import { ArrowRight, Search } from "lucide-react";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";
import { ServiceCategorySelect } from "@/components/marketplace/category-showcase";
import { CategoryChips } from "@/components/marketplace/category-chips";
import { ExploreResults } from "@/components/marketplace/explore-results";
import { normalizeCategorySlug, normalizeSearchQuery, normalizeSearchSort } from "@/modules/marketplace/search";

export const metadata: Metadata = {
  title: "Explore services",
  description: "Browse synthetic example services in the ServeHub marketplace demonstration.",
};

type ExploreSearchParams = Record<string, string | string[] | undefined>;

export default async function ExplorePage({
  searchParams,
}: Readonly<{ searchParams: Promise<ExploreSearchParams> }>) {
  const params = await searchParams;
  const query = normalizeSearchQuery(params.q);
  const categorySlug = normalizeCategorySlug(params.category);
  const sort = normalizeSearchSort(params.sort);

  return (
    <main>
      <PublicHeader />
      <section className="explore-page shell" aria-labelledby="explore-title">
        <div className="page-heading" data-reveal="true">
          <p className="eyebrow muted-eyebrow">The service marketplace</p>
          <h1 className="page-title" id="explore-title">Find the right service for the work ahead.</h1>
          <p className="page-description">Explore synthetic sample listings across configurable service areas. Demo records do not represent real providers or live availability.</p>
        </div>

        <form action="/explore" className="discovery-form" role="search" data-tour="customer-discovery">
          <label className="discovery-query">
            <Search size={18} aria-hidden="true" />
            <span className="discovery-query-copy">
              <span className="field-caption">WHAT</span>
              <span className="sr-only">Search services</span>
              <input name="q" defaultValue={query} maxLength={100} placeholder="Try electrical, vehicle, bookkeeping…" />
            </span>
          </label>
          <ServiceCategorySelect className="discovery-select" selected={categorySlug ?? ""} />
          <label className="discovery-select sort-select">
            <span className="field-caption">SORT</span>
            <span className="sr-only">Sort results</span>
            <select name="sort" defaultValue={sort}>
              <option value="recommended">Recommended</option>
              <option value="price_asc">Price: low to high</option>
              <option value="price_desc">Price: high to low</option>
            </select>
          </label>
          <button type="submit" className="discovery-submit">Search <ArrowRight size={16} /></button>
        </form>

        <CategoryChips activeSlug={categorySlug ?? undefined} query={query} sort={sort} />

        <ExploreResults query={query} categorySlug={categorySlug} sort={sort} />
      </section>
      <PublicFooter />
    </main>
  );
}
