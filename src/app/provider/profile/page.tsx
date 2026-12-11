import type { Metadata } from "next";
import { ProfileSummary } from "@/components/dashboard/profile-summary";
import { WorkspacePage } from "@/components/dashboard/workspace-page";

export const metadata: Metadata = { title: "Provider profile" };

export default function ProviderProfileWorkspacePage() {
  return <WorkspacePage role="provider" title="Provider profile" description="Synthetic business details; no real-world verification is implied."><ProfileSummary /></WorkspacePage>;
}
