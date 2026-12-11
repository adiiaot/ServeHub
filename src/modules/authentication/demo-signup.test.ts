import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { seedDemoDataset } from "@/data/seed";
import {
  buildSignupProfile,
  emptySignupDraft,
  resolveSignupIdentity,
  signupDisplayName,
  socialSignupProfile,
  validateSignupDraft,
} from "./demo-signup";

const validCustomer = {
  ...emptySignupDraft("customer"),
  firstName: "Nia",
  lastName: "Bello",
  email: "nia.bello@example.test",
};

describe("simulated signup", () => {
  it("validates the visible customer fields without storing credentials", () => {
    assert.deepEqual(validateSignupDraft(validCustomer, "longenough", true), {});

    const missing = validateSignupDraft(emptySignupDraft("customer"), "", false);
    assert.ok(missing.firstName);
    assert.ok(missing.email);
    assert.ok(missing.password);
    assert.ok(missing.consent);
    assert.equal(missing.businessName, undefined);
  });

  it("requires a business name and a well-formed email for providers", () => {
    const draft = { ...validCustomer, role: "provider" as const, email: "not-an-email" };
    const errors = validateSignupDraft(draft, "longenough", true);
    assert.ok(errors.businessName);
    assert.ok(errors.email);

    const validProvider = { ...draft, businessName: "Bello Home Care", email: "hello@example.test" };
    assert.deepEqual(validateSignupDraft(validProvider, "longenough", true), {});
  });

  it("maps a signup onto the preloaded role account but keeps the entered name", () => {
    const profile = buildSignupProfile(validCustomer, "email");
    const identity = resolveSignupIdentity(seedDemoDataset, profile);

    assert.equal(identity.userId, "user_customer_01");
    assert.equal(identity.role, "customer");
    assert.equal(identity.displayName, "Nia Bello");
    assert.equal(signupDisplayName(profile), "Nia Bello");

    const providerProfile = buildSignupProfile(
      { ...validCustomer, role: "provider", businessName: "Bello Home Care" },
      "email",
    );
    const providerIdentity = resolveSignupIdentity(seedDemoDataset, providerProfile);
    assert.equal(providerIdentity.userId, "user_provider_01");
    assert.equal(providerIdentity.displayName, "Bello Home Care");
  });

  it("builds synthetic social profiles without a password", () => {
    const google = socialSignupProfile("google", "customer");
    assert.equal(google.method, "google");
    assert.equal(google.email, "alex.morgan@example.test");
    assert.equal(signupDisplayName(google), "Alex Morgan");
    assert.equal("password" in google, false);

    const appleProvider = socialSignupProfile("apple", "provider");
    assert.equal(appleProvider.method, "apple");
    assert.equal(appleProvider.businessName, "Lee Home Services");
    assert.equal(resolveSignupIdentity(seedDemoDataset, appleProvider).userId, "user_provider_01");
  });
});
