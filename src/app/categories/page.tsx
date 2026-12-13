import type { Metadata } from "next";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";
import { CategoryDirectory } from "@/components/marketplace/category-showcase";

export const metadata: Metadata = {
  title: "Service categories",
  description: "Browse the configurable sample categories in the ServeHub demonstration.",
};

export default function CategoriesPage() {
  return (
    <main>
      <PublicHeader />
      <section className="explore-page shell" aria-labelledby="categories-title">
        <div className="page-heading" data-reveal="true">
          <p className="eyebrow muted-eyebrow">Configurable service areas</p>
          <h1 className="page-title" id="categories-title">A starting point, not a limitation.</h1>
          <p className="page-description">These synthetic categories illustrate how a marketplace can adapt to different service industries.</p>
        </div>
        <CategoryDirectory />
      </section>
      <PublicFooter />
    </main>
  );
}
