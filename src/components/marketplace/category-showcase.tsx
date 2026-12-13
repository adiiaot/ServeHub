"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceCategory } from "@/types/domain";
import { useDemoData } from "@/hooks/use-demo-data";

function activeCategories(categories: ServiceCategory[]) {
  return categories.filter((category) => category.isActive).sort((left, right) => left.sortOrder - right.sortOrder);
}

export function CategoryShowcase() {
  const dataset = useDemoData();
  const categories = useMemo(() => activeCategories(dataset.categories), [dataset.categories]);

  if (!categories.length) return <p className="empty-activity">No service categories are active in this browser demo.</p>;

  return (
    <div className="category-list" data-reveal-stagger="true">
      {categories.map((category, index) => (
        <Link className="category-item" data-reveal="true" href={`/explore?category=${category.slug}`} key={category.id}>
          <Image src={category.imageAsset} alt={category.imageAlt} fill sizes="(max-width: 620px) 48vw, (max-width: 900px) 46vw, 32vw" className="category-photo" />
          <span className="category-shade" aria-hidden="true" />
          <span className="category-label">{category.name}</span>
          <span className="category-number">{String(index + 1).padStart(2, "0")} <span>/ {String(categories.length).padStart(2, "0")}</span></span>
        </Link>
      ))}
    </div>
  );
}

export function ServiceCategorySelect({ selected = "", className = "location-field", caption = true }: { selected?: string; className?: string; caption?: boolean }) {
  const dataset = useDemoData();
  const categories = useMemo(() => activeCategories(dataset.categories), [dataset.categories]);

  return (
    <label className={className}>
      {caption && <span className="field-caption">SERVICE AREA</span>}
      <select name="category" defaultValue={selected} aria-label="Filter by service area">
        <option value="">All areas</option>
        {categories.map((category) => <option value={category.slug} key={category.id}>{category.name}</option>)}
      </select>
    </label>
  );
}

export function CategoryDirectory() {
  const dataset = useDemoData();
  const categories = useMemo(() => activeCategories(dataset.categories), [dataset.categories]);

  return (
    <div className="category-directory" data-reveal-stagger="true">
      {categories.length ? categories.map((category) => (
        <Link className="directory-card" data-reveal="true" href={`/explore?category=${category.slug}`} key={category.id}>
          <div className="directory-image-wrap"><Image src={category.imageAsset} alt={category.imageAlt} fill sizes="(max-width: 620px) 100vw, 50vw" className="directory-image" /></div>
          <div className="directory-card-copy"><span>{category.name}</span><p>{category.description}</p><ArrowUpRight size={17} aria-hidden="true" /></div>
        </Link>
      )) : <p className="empty-activity">No service categories are active in this browser demo.</p>}
    </div>
  );
}
