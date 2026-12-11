"use client";

import { Building2, MapPin, UserRound } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useDemoData } from "@/hooks/use-demo-data";
import { useDemoSession } from "@/hooks/use-demo-session";

export function ProfileSummary() {
  const dataset = useDemoData();
  const userId = useDemoSession().identity?.userId ?? "";

  const user = dataset.users.find((item) => item.id === userId);
  const provider = dataset.providers.find((item) => item.userId === userId);

  return (
    <div className="profile-summary-grid">
      <Card><CardHeader><CardTitle>Demo identity</CardTitle></CardHeader><CardContent className="profile-summary-content">
        <span className="profile-summary-icon"><UserRound size={20} /></span>
        <div><strong>{user?.displayName ?? "Loading demo identity"}</strong><span>{user?.email ?? ""}</span><small>{user?.role ?? ""} · synthetic account</small></div>
      </CardContent></Card>
      {provider && <Card><CardHeader><CardTitle>Provider profile</CardTitle></CardHeader><CardContent className="profile-summary-content">
        <span className="profile-summary-icon"><Building2 size={20} /></span>
         <div><strong>{provider.businessName}</strong><span>{provider.summary}</span><small><MapPin size={12} /> {provider.locationLabel}</small><small>Demo review status: {provider.verificationStatus === "approved" ? "approved (synthetic)" : provider.verificationStatus === "rejected" ? "not approved" : "pending"}</small></div>
      </CardContent></Card>}
      <p className="dashboard-disclaimer">Demo profile fields are synthetic and are not identity or business verification.</p>
    </div>
  );
}
