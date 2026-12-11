import type { Metadata } from "next";
import { ProfileSummary } from "@/components/dashboard/profile-summary";
import { WorkspacePage } from "@/components/dashboard/workspace-page";

export const metadata: Metadata = { title: "Customer profile" };

export default function CustomerProfilePage() {
  return <WorkspacePage role="customer" title="Profile" description="A synthetic account profile for this browser's demo session."><ProfileSummary /></WorkspacePage>;
}
