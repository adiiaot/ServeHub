"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Apple,
  ArrowRight,
  BriefcaseBusiness,
  Check,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import { BrowserDemoSessionStore } from "@/modules/authentication/demo-auth";
import {
  SIGNUP_CITIES,
  SOCIAL_DEMO_PROFILES,
  buildSignupProfile,
  emptySignupDraft,
  resolveSignupIdentity,
  saveSignupProfile,
  socialSignupProfile,
  validateSignupDraft,
  type DemoSignupDraft,
  type DemoSignupProfile,
  type SignupFieldErrors,
  type SignupRole,
} from "@/modules/authentication/demo-signup";
import { resetWalkthrough } from "@/modules/onboarding/walkthrough-store";
import { seedDemoDataset } from "@/data/seed";

const roleOptions: { role: SignupRole; label: string; hint: string; icon: typeof UserRound }[] = [
  {
    role: "customer",
    label: "Customer",
    hint: "Find services, request a booking, and follow a simulated checkout.",
    icon: UserRound,
  },
  {
    role: "provider",
    label: "Service provider",
    hint: "Manage listings, respond to requests, and review demo earnings.",
    icon: BriefcaseBusiness,
  },
];

export function SignupForm() {
  const router = useRouter();
  const [draft, setDraft] = useState<DemoSignupDraft>(() => emptySignupDraft());
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<SignupFieldErrors>({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);
  const [socialProvider, setSocialProvider] = useState<"google" | "apple" | null>(null);

  const selectedRole = roleOptions.find((option) => option.role === draft.role) ?? roleOptions[0];
  const socialPerson = socialProvider ? SOCIAL_DEMO_PROFILES[socialProvider] : null;
  const socialName = socialProvider === "google" ? "Google" : "Apple";

  function updateField<K extends keyof DemoSignupDraft>(key: K, value: DemoSignupDraft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function chooseRole(role: SignupRole) {
    setDraft((current) => ({ ...current, role }));
    setErrors({});
    setFormError("");
  }

  function completeSignup(profile: DemoSignupProfile) {
    try {
      const identity = resolveSignupIdentity(seedDemoDataset, profile);
      saveSignupProfile(profile);
      new BrowserDemoSessionStore().write(identity);
      resetWalkthrough(identity);
      router.push("/welcome");
    } catch {
      setBusy(false);
      setSocialProvider(null);
      setFormError("This browser could not start the simulated session. Check that storage is enabled, then try again.");
    }
  }

  async function submitEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;

    const nextErrors = validateSignupDraft(draft, password, consent);
    setErrors(nextErrors);
    setFormError("");
    if (Object.keys(nextErrors).length > 0) return;

    setBusy(true);
    await new Promise((resolve) => window.setTimeout(resolve, 550));
    completeSignup(buildSignupProfile(draft, "email"));
  }

  async function continueWithSocial() {
    if (!socialProvider || busy) return;
    setBusy(true);
    const profile = socialSignupProfile(socialProvider, draft.role, draft.city || "Lagos");
    await new Promise((resolve) => window.setTimeout(resolve, 500));
    completeSignup(profile);
  }

  return (
    <>
      <div className="signup-layout">
        <aside className="signup-aside">
          <p className="eyebrow">A simulated onboarding</p>
          <h1 className="page-title">Your next project starts here.</h1>
          <p className="signup-aside-copy">
            Create a demo profile to see the full ServeHub journey — from a first search to a
            booking request and a simulated checkout.
          </p>
          <ul className="signup-points">
            <li><Check size={13} aria-hidden="true" /> Choose a customer or provider account</li>
            <li><Check size={13} aria-hidden="true" /> Try email, Google, or Apple sign-up</li>
            <li><Check size={13} aria-hidden="true" /> Get a personalized next-steps checklist</li>
          </ul>
          <div className="signup-safety">
            <ShieldCheck size={18} aria-hidden="true" />
            <p>
              <strong>Demo only.</strong> Passwords are never stored, logged, or sent. Your details
              personalize this browser session, while all listings and records stay synthetic.
            </p>
          </div>
        </aside>

        <div className="signup-card">
          <div className="signup-role-tabs" role="group" aria-label="Choose a demo account type">
            {roleOptions.map(({ role, label, icon: Icon }) => (
              <button
                className="signup-role-tab"
                key={role}
                type="button"
                aria-pressed={draft.role === role}
                onClick={() => chooseRole(role)}
                disabled={busy}
              >
                <Icon size={16} aria-hidden="true" /> {label}
              </button>
            ))}
          </div>
          <p className="signup-role-hint">{selectedRole.hint}</p>

          <div className="signup-social">
            <button
              className="social-button"
              type="button"
              onClick={() => setSocialProvider("google")}
              disabled={busy}
            >
              <span className="social-g" aria-hidden="true">G</span> Continue with Google
            </button>
            <button
              className="social-button"
              type="button"
              onClick={() => setSocialProvider("apple")}
              disabled={busy}
            >
              <Apple size={17} aria-hidden="true" /> Continue with Apple
            </button>
          </div>

          <div className="social-divider"><span>or sign up with email</span></div>

          <form className="signup-form" onSubmit={submitEmail} noValidate>
            <div className="signup-name-grid">
              <div className="signup-field">
                <label htmlFor="signup-first-name">First name</label>
                <input
                  id="signup-first-name"
                  autoComplete="given-name"
                  maxLength={40}
                  value={draft.firstName}
                  onChange={(event) => updateField("firstName", event.target.value)}
                  aria-invalid={Boolean(errors.firstName)}
                  aria-describedby={errors.firstName ? "signup-first-error" : undefined}
                />
                {errors.firstName && <small className="signup-field-error" id="signup-first-error">{errors.firstName}</small>}
              </div>
              <div className="signup-field">
                <label htmlFor="signup-last-name">Last name <span className="signup-optional">(optional)</span></label>
                <input
                  id="signup-last-name"
                  autoComplete="family-name"
                  maxLength={40}
                  value={draft.lastName}
                  onChange={(event) => updateField("lastName", event.target.value)}
                  aria-invalid={Boolean(errors.lastName)}
                  aria-describedby={errors.lastName ? "signup-last-error" : undefined}
                />
                {errors.lastName && <small className="signup-field-error" id="signup-last-error">{errors.lastName}</small>}
              </div>
            </div>

            {draft.role === "provider" && (
              <div className="signup-field">
                <label htmlFor="signup-business">Business name</label>
                <input
                  id="signup-business"
                  autoComplete="organization"
                  maxLength={60}
                  placeholder="e.g. Bello Home Care"
                  value={draft.businessName}
                  onChange={(event) => updateField("businessName", event.target.value)}
                  aria-invalid={Boolean(errors.businessName)}
                  aria-describedby={errors.businessName ? "signup-business-error" : undefined}
                />
                {errors.businessName && <small className="signup-field-error" id="signup-business-error">{errors.businessName}</small>}
              </div>
            )}

            <div className="signup-field">
              <label htmlFor="signup-email">Email address</label>
              <input
                id="signup-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                maxLength={120}
                placeholder="you@example.test"
                value={draft.email}
                onChange={(event) => updateField("email", event.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "signup-email-error" : undefined}
              />
              {errors.email && <small className="signup-field-error" id="signup-email-error">{errors.email}</small>}
            </div>

            <div className="signup-name-grid">
              <div className="signup-field">
                <label htmlFor="signup-city">City</label>
                <select
                  id="signup-city"
                  value={draft.city}
                  onChange={(event) => updateField("city", event.target.value)}
                >
                  {SIGNUP_CITIES.map((city) => <option key={city} value={city}>{city}</option>)}
                </select>
              </div>
              <div className="signup-field">
                <label htmlFor="signup-password">Password</label>
                <div className="signup-password-wrap">
                  <input
                    id="signup-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    maxLength={72}
                    placeholder="At least 8 characters"
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      setErrors((current) => ({ ...current, password: undefined }));
                    }}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={errors.password ? "signup-password-error" : "signup-password-hint"}
                  />
                  <button
                    className="signup-password-toggle"
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((visible) => !visible)}
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {errors.password && <small className="signup-field-error" id="signup-password-error">{errors.password}</small>}
              </div>
            </div>
            <p className="signup-hint" id="signup-password-hint">
              <Lock size={12} aria-hidden="true" /> Simulated only — this password is never stored or sent.
            </p>

            <label className="signup-consent">
              <input
                type="checkbox"
                checked={consent}
                onChange={(event) => {
                  setConsent(event.target.checked);
                  setErrors((current) => ({ ...current, consent: undefined }));
                }}
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={errors.consent ? "signup-consent-error" : undefined}
              />
              <span>I understand this is a simulated demo. No real account, password, or payment is created.</span>
            </label>
            {errors.consent && <small className="signup-field-error" id="signup-consent-error">{errors.consent}</small>}

            {formError && <p className="form-error" role="alert">{formError}</p>}

            <button className="signup-submit" type="submit" disabled={busy}>
              {busy
                ? "Preparing your demo…"
                : draft.role === "provider"
                  ? "Create provider demo"
                  : "Create customer demo"}
            </button>
          </form>

          <p className="signup-alt">
            Already have a demo role? <Link href="/demo">Continue to demo access</Link>
          </p>
          <p className="signup-fineprint">
            No real sign-up, payment, or identity verification happens here.
          </p>
        </div>
      </div>

      {socialPerson && socialProvider && (
        <div
          className="social-sim-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !busy) setSocialProvider(null);
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape" && !busy) setSocialProvider(null);
          }}
        >
          <div className="social-sim-dialog" role="dialog" aria-modal="true" aria-labelledby="social-sim-title">
            <button
              className="social-sim-close"
              type="button"
              aria-label={`Close simulated ${socialName} sign-in`}
              onClick={() => setSocialProvider(null)}
              disabled={busy}
            >
              <X size={16} />
            </button>
            <div className={`social-sim-mark ${socialProvider}`} aria-hidden="true">
              {socialProvider === "google" ? <span>G</span> : <Apple size={21} />}
            </div>
            <h2 id="social-sim-title">Simulated {socialName} sign-in</h2>
            <p>
              This panel stands in for the {socialName} account chooser. No real {socialName} account
              is contacted and no password is used.
            </p>
            <p className="social-sim-context">
              Joining as a {selectedRole.label.toLowerCase()} in {draft.city || "Lagos"}.
            </p>
            <button className="social-account" type="button" onClick={continueWithSocial} disabled={busy} autoFocus>
              <span className="social-account-avatar">{socialPerson.firstName.charAt(0)}</span>
              <span>
                <strong>{socialPerson.firstName} {socialPerson.lastName}</strong>
                <small>{socialPerson.email}</small>
              </span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
            <p className="social-sim-foot">Synthetic profile · demo data only</p>
          </div>
        </div>
      )}
    </>
  );
}
