import type { DemoDataset, UserRole } from "@/types/domain";
import { listDemoAccounts, type DemoIdentity } from "@/modules/authentication/demo-auth";

export type SignupRole = Extract<UserRole, "customer" | "provider">;
export type SignupMethod = "email" | "google" | "apple";

export interface DemoSignupDraft {
  role: SignupRole;
  firstName: string;
  lastName: string;
  businessName: string;
  email: string;
  city: string;
}

export interface DemoSignupProfile extends DemoSignupDraft {
  method: SignupMethod;
  createdAt: string;
}

export type SignupFieldErrors = Partial<Record<"firstName" | "lastName" | "businessName" | "email" | "password" | "consent", string>>;

export const SIGNUP_PROFILE_KEY = "servehub:signup-profile:v1";

export const SIGNUP_CITIES = ["Lagos", "Abuja", "Port Harcourt", "Remote"] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function emptySignupDraft(role: SignupRole = "customer"): DemoSignupDraft {
  return { role, firstName: "", lastName: "", businessName: "", email: "", city: "Lagos" };
}

/** Validates the visible signup fields; the password is checked but never stored. */
export function validateSignupDraft(
  draft: DemoSignupDraft,
  password: string,
  consent: boolean,
): SignupFieldErrors {
  const errors: SignupFieldErrors = {};
  const firstName = draft.firstName.trim();
  const lastName = draft.lastName.trim();
  const businessName = draft.businessName.trim();
  const email = draft.email.trim();

  if (!firstName) errors.firstName = "Enter your first name.";
  else if (firstName.length > 40) errors.firstName = "Use 40 characters or fewer.";

  if (lastName.length > 40) errors.lastName = "Use 40 characters or fewer.";

  if (draft.role === "provider") {
    if (!businessName) errors.businessName = "Enter your business name.";
    else if (businessName.length < 2 || businessName.length > 60) errors.businessName = "Use between 2 and 60 characters.";
  }

  if (!email) errors.email = "Enter your email address.";
  else if (email.length > 120 || !EMAIL_PATTERN.test(email)) errors.email = "Enter a valid email address.";

  if (password.length < 8) errors.password = "Use at least 8 characters. This is simulated only.";

  if (!consent) errors.consent = "Confirm that you understand this is a simulated account.";

  return errors;
}

/** Trims the draft and records which simulated method was used. No credential is included. */
export function buildSignupProfile(draft: DemoSignupDraft, method: SignupMethod): DemoSignupProfile {
  return {
    role: draft.role,
    firstName: draft.firstName.trim(),
    lastName: draft.lastName.trim(),
    businessName: draft.businessName.trim(),
    email: draft.email.trim(),
    city: draft.city,
    method,
    createdAt: new Date().toISOString(),
  };
}

export function signupDisplayName(profile: DemoSignupProfile): string {
  if (profile.role === "provider") return profile.businessName || profile.firstName;
  return [profile.firstName, profile.lastName].filter(Boolean).join(" ") || profile.firstName;
}

/**
 * Maps a simulated signup to the preloaded demo account for that role so the
 * workspace has sample records, while personalizing the session display name.
 */
export function resolveSignupIdentity(dataset: DemoDataset, profile: DemoSignupProfile): DemoIdentity {
  const account = listDemoAccounts(dataset, profile.role)[0];
  if (!account) {
    throw new Error("No synthetic demo account is available for this role.");
  }
  return {
    userId: account.id,
    displayName: signupDisplayName(profile),
    role: profile.role,
  };
}

export const SOCIAL_DEMO_PROFILES: Readonly<Record<"google" | "apple", Readonly<{ firstName: string; lastName: string; email: string }>>> = {
  google: { firstName: "Alex", lastName: "Morgan", email: "alex.morgan@example.test" },
  apple: { firstName: "Jordan", lastName: "Lee", email: "jordan.lee@example.test" },
};

/** Builds a synthetic social profile so the provider chooser can be demonstrated without OAuth. */
export function socialSignupProfile(method: "google" | "apple", role: SignupRole, city = "Lagos"): DemoSignupProfile {
  const person = SOCIAL_DEMO_PROFILES[method];
  return buildSignupProfile(
    {
      role,
      firstName: person.firstName,
      lastName: person.lastName,
      businessName: role === "provider" ? `${person.lastName} Home Services` : "",
      email: person.email,
      city,
    },
    method,
  );
}

function isSignupRole(value: unknown): value is SignupRole {
  return value === "customer" || value === "provider";
}

function isSignupMethod(value: unknown): value is SignupMethod {
  return value === "email" || value === "google" || value === "apple";
}

/** Reads the last simulated signup profile from local storage, never credentials. */
export function readSignupProfile(): DemoSignupProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(SIGNUP_PROFILE_KEY) ?? "null");
    if (
      typeof parsed === "object" && parsed !== null &&
      "role" in parsed && isSignupRole(parsed.role) &&
      "method" in parsed && isSignupMethod(parsed.method) &&
      "firstName" in parsed && typeof parsed.firstName === "string" &&
      "email" in parsed && typeof parsed.email === "string" &&
      "createdAt" in parsed && typeof parsed.createdAt === "string"
    ) {
      return {
        role: parsed.role,
        method: parsed.method,
        firstName: parsed.firstName,
        lastName: "lastName" in parsed && typeof parsed.lastName === "string" ? parsed.lastName : "",
        businessName: "businessName" in parsed && typeof parsed.businessName === "string" ? parsed.businessName : "",
        email: parsed.email,
        city: "city" in parsed && typeof parsed.city === "string" ? parsed.city : "",
        createdAt: parsed.createdAt,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveSignupProfile(profile: DemoSignupProfile): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SIGNUP_PROFILE_KEY, JSON.stringify(profile));
}
