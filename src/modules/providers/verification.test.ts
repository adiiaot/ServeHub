import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { seedDemoDataset } from "@/data/seed";
import { ProviderVerificationError, updateProviderVerification } from "./verification";

describe("synthetic provider review workflow", () => {
  it("lets an active admin change a provider review state without mutating the source dataset", () => {
    const next = updateProviderVerification(seedDemoDataset, "provider_02", "rejected", { userId: "user_admin_01", role: "admin" }, "2026-12-10T10:00:00.000Z");
    assert.equal(next.providers.find((item) => item.id === "provider_02")?.verificationStatus, "rejected");
    assert.equal(seedDemoDataset.providers.find((item) => item.id === "provider_02")?.verificationStatus, "pending");
  });

  it("rejects non-admin actors, inactive admins, unknown providers, and invalid timestamps", () => {
    assert.throws(() => updateProviderVerification(seedDemoDataset, "provider_02", "approved", { userId: "user_provider_01", role: "provider" }, "2026-12-10T10:00:00.000Z"), ProviderVerificationError);
    const inactiveAdminDataset = { ...seedDemoDataset, users: seedDemoDataset.users.map((user) => user.id === "user_admin_01" ? { ...user, isActive: false } : user) };
    assert.throws(() => updateProviderVerification(inactiveAdminDataset, "provider_02", "approved", { userId: "user_admin_01", role: "admin" }, "2026-12-10T10:00:00.000Z"), ProviderVerificationError);
    assert.throws(() => updateProviderVerification(seedDemoDataset, "unknown", "approved", { userId: "user_admin_01", role: "admin" }, "2026-12-10T10:00:00.000Z"), ProviderVerificationError);
    assert.throws(() => updateProviderVerification(seedDemoDataset, "provider_02", "approved", { userId: "user_admin_01", role: "admin" }, "bad-date"), ProviderVerificationError);
  });
});
