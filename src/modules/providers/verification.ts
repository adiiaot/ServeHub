import type { DemoDataset, ProviderProfile } from "@/types/domain";

export type ProviderVerificationStatus = ProviderProfile["verificationStatus"];

export class ProviderVerificationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ProviderVerificationError";
  }
}

/** Updates only synthetic provider review state; it is not an identity verification service. */
export function updateProviderVerification(
  dataset: DemoDataset,
  providerId: string,
  status: ProviderVerificationStatus,
  actor: { userId: string; role: string },
  updatedAt: string,
): DemoDataset {
  const admin = dataset.users.find((user) => user.id === actor.userId && user.role === "admin" && user.isActive);
  if (actor.role !== "admin" || !admin) throw new ProviderVerificationError("An active administrator demo role is required.");
  if (!["pending", "approved", "rejected"].includes(status)) throw new ProviderVerificationError("Unknown provider review status.");
  if (!Number.isFinite(Date.parse(updatedAt))) throw new ProviderVerificationError("A valid review timestamp is required.");
  if (!dataset.providers.some((provider) => provider.id === providerId)) throw new ProviderVerificationError("Provider profile not found.");

  return {
    ...dataset,
    providers: dataset.providers.map((provider) => provider.id === providerId ? { ...provider, verificationStatus: status } : provider),
  };
}
