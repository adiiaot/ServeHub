"use client";

import { useState } from "react";
import { Check, EyeOff, Layers3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { BrowserDemoSessionStore } from "@/modules/authentication/demo-auth";
import { demoRepository } from "@/modules/marketplace/repository";
import { useDemoData } from "@/hooks/use-demo-data";

export function AdminCategories() {
  const dataset = useDemoData();
  const [message, setMessage] = useState("");

  function toggleCategory(categoryId: string) {
    try {
      const session = new BrowserDemoSessionStore().read();
      if (session?.role !== "admin") throw new Error("Administrator demo role required.");
      const current = demoRepository.read();
      const categories = current.categories.map((category) => category.id === categoryId ? { ...category, isActive: !category.isActive } : category);
      demoRepository.save({ ...current, categories });
      setMessage("");
    } catch {
      setMessage("Category changes could not be saved in this browser.");
    }
  }

  return (
    <div className="admin-category-list">
      {message && <p className="form-error" role="alert">{message}</p>}
      {[...dataset.categories].sort((left, right) => left.sortOrder - right.sortOrder).map((category) => (
        <Card className="admin-category-row" key={category.id}>
          <div className="admin-category-icon"><Layers3 size={17} /></div>
          <div className="admin-category-copy"><strong>{category.name}</strong><span>{category.description}</span></div>
          <Badge variant={category.isActive ? "positive" : "neutral"}>{category.isActive ? "Active" : "Inactive"}</Badge>
          <button type="button" className="quiet-action" onClick={() => toggleCategory(category.id)}>{category.isActive ? <><EyeOff size={14} /> Deactivate</> : <><Check size={14} /> Activate</>}</button>
        </Card>
      ))}
    </div>
  );
}
