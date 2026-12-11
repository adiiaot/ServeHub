"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { useDemoSession } from "@/hooks/use-demo-session";
import { readSignupProfile, type DemoSignupProfile } from "@/modules/authentication/demo-signup";

type NextStep = Readonly<{ title: string; detail: string; href: string; action: string }>;

const nextSteps: Record<"customer" | "provider", NextStep[]> = {
  customer: [
    {
      title: "Take the customer tour",
      detail: "Open the workspace and let the short guided tour point out your bookings, simulated checkout, reviews, and notifications.",
      href: "/customer/dashboard",
      action: "Start the tour",
    },
    {
      title: "Explore a service",
      detail: "Search by keyword or category, then open a listing to compare scope, provider, price, and availability.",
      href: "/explore",
      action: "Browse services",
    },
    {
      title: "Send a booking request",
      detail: "Pick a sample service, choose a date, and send a request. No payment is taken at this stage.",
      href: "/services/listing_home_01",
      action: "Open a sample listing",
    },
    {
      title: "Track the request and check out",
      detail: "Follow the booking through acceptance and try the simulated payment journey, including a declined payment.",
      href: "/customer/bookings",
      action: "Open my bookings",
    },
  ],
  provider: [
    {
      title: "Take the provider tour",
      detail: "Open the workspace and let the short guided tour point out your listings, incoming requests, earnings, and activity.",
      href: "/provider/dashboard",
      action: "Start the tour",
    },
    {
      title: "Review your services",
      detail: "Inspect the sample listings, pricing units, descriptions, and availability attached to the provider account.",
      href: "/provider/services",
      action: "Open my services",
    },
    {
      title: "Respond to a request",
      detail: "Accept or decline a sample request, then move the booking through the service stages.",
      href: "/provider/bookings",
      action: "Open requests",
    },
    {
      title: "Follow the earnings trail",
      detail: "See how completed demo transactions, service charges, and payouts add up in the provider workspace.",
      href: "/provider/earnings",
      action: "Open earnings",
    },
  ],
};

const roleLabels: Record<"customer" | "provider", string> = {
  customer: "Customer",
  provider: "Service provider",
};

const methodLabels: Record<DemoSignupProfile["method"], string> = {
  email: "Email (simulated)",
  google: "Google (simulated)",
  apple: "Apple (simulated)",
};

export function SignupWelcome() {
  const router = useRouter();
  const session = useDemoSession();
  const [storedProfile] = useState<DemoSignupProfile | null>(() => readSignupProfile());

  useEffect(() => {
    if (!session.ready) return;
    if (!session.identity) router.replace("/signup");
    else if (session.identity.role === "admin") router.replace("/admin/dashboard");
  }, [session.ready, session.identity, router]);

  if (!session.ready || !session.identity) {
    return <div className="welcome-loading" role="status">Preparing your demo welcome…</div>;
  }

  const identity = session.identity;
  if (identity.role === "admin") {
    return <div className="welcome-loading" role="status">Opening the administrator console…</div>;
  }

  const profile = storedProfile && storedProfile.role === identity.role ? storedProfile : null;
  const steps = nextSteps[identity.role];
  const roleLabel = roleLabels[identity.role];
  const displayName = identity.displayName;
  const contactName = profile ? [profile.firstName, profile.lastName].filter(Boolean).join(" ") : "";
  const greeting = profile?.firstName || identity.displayName;
  const email = profile?.email ?? "Demo account";
  const method = profile ? methodLabels[profile.method] : "Demo access";
  const city = profile?.city || "Not set";
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <section className="welcome-page shell" aria-labelledby="welcome-title">
      <div className="welcome-heading">
        <p className="eyebrow">Demo account ready</p>
        <h1 className="page-title" id="welcome-title">Welcome, {greeting}.</h1>
        <p className="page-description">
          You&rsquo;re exploring as a simulated {roleLabel.toLowerCase()}. Start with the tour, then work
          down the list — every action uses sample data.
        </p>
      </div>

      <div className="welcome-layout">
        <div>
          <ol className="welcome-steps">
            {steps.map((step, index) => (
              <li className={`welcome-step${index === 0 ? " is-first" : ""}`} key={step.title}>
                <span className="welcome-step-number" aria-hidden="true">{index + 1}</span>
                <div className="welcome-step-copy">
                  {index === 0 && <span className="welcome-step-label">Recommended start</span>}
                  <h2>{step.title}</h2>
                  <p>{step.detail}</p>
                  <Link className="welcome-step-link" href={step.href}>
                    {step.action} <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </li>
            ))}
          </ol>

          <div className="welcome-actions">
            <Link className="welcome-primary" href={`/${identity.role}/dashboard`}>
              Start the guided tour <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link className="welcome-secondary" href="/guide">
              <BookOpen size={15} aria-hidden="true" /> Open the demo guide
            </Link>
          </div>
          <p className="welcome-note">
            The role tour also appears inside the workspace until you finish or skip it. If you skip
            it, use &ldquo;Start role tour again&rdquo; to reopen it. Nothing here connects to a real
            account, password, or payment.
          </p>
        </div>

        <aside className="welcome-aside">
          <div className="welcome-card">
            <h2>Your demo profile</h2>
            <div className="welcome-account">
              <span className="welcome-avatar" aria-hidden="true">{initial}</span>
              <span>
                <strong>{displayName}</strong>
                <small>{email}</small>
              </span>
            </div>
            <dl className="welcome-facts">
              <div><dt>Exploring as</dt><dd>{roleLabel}</dd></div>
              {profile?.role === "provider" && contactName && <div><dt>Contact</dt><dd>{contactName}</dd></div>}
              <div><dt>Signup method</dt><dd>{method}</dd></div>
              <div><dt>City</dt><dd>{city}</dd></div>
            </dl>
          </div>

          <div className="welcome-tip">
            <Sparkles size={16} aria-hidden="true" />
            <span>
              Tip: use &ldquo;Exit demo role&rdquo; in your workspace to compare the same sample
              records from another perspective.
            </span>
          </div>

          <div className="welcome-card">
            <h2>Not the right profile?</h2>
            <p className="welcome-card-copy">
              Create a different simulated account, or choose a preloaded demo role.
            </p>
            <div className="welcome-card-links">
              <Link href="/signup">Sign up again</Link>
              <Link href="/demo">Choose a demo role</Link>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
