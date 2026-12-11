"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useDemoData } from "@/hooks/use-demo-data";
import type { ServiceCategory } from "@/types/domain";

type SearchSort = "recommended" | "price_asc" | "price_desc";

function activeCategories(categories: ServiceCategory[]) {
  return categories.filter((category) => category.isActive).sort((left, right) => left.sortOrder - right.sortOrder);
}

export function CategoryChips({
  activeSlug,
  query,
  sort,
}: Readonly<{ activeSlug?: string; query: string; sort: SearchSort }>) {
  const dataset = useDemoData();
  const categories = useMemo(() => activeCategories(dataset.categories), [dataset.categories]);

  function hrefFor(slug?: string) {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (slug) params.set("category", slug);
    if (sort !== "recommended") params.set("sort", sort);
    const search = params.toString();
    return search ? `/explore?${search}` : "/explore";
  }

  if (!categories.length) return null;

  return (
    <nav className="category-chips" aria-label="Filter by service area">
      <Link
        className={`category-chip${activeSlug ? "" : " is-active"}`}
        href={hrefFor()}
        aria-current={activeSlug ? undefined : "page"}
      >
        All services
      </Link>
      {categories.map((category) => (
        <Link
          className={`category-chip${activeSlug === category.slug ? " is-active" : ""}`}
          href={hrefFor(category.slug)}
          key={category.id}
          aria-current={activeSlug === category.slug ? "page" : undefined}
        >
          {category.name}
        </Link>
      ))}
    </nav>
  );
}
