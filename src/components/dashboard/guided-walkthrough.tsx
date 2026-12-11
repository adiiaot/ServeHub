"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, ChevronUp, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { DemoIdentity } from "@/modules/authentication/demo-auth";
import type { UserRole } from "@/types/domain";
import { dismissWalkthrough, getWalkthroughSnapshot, resetWalkthrough, setWalkthroughStep, subscribeWalkthrough } from "@/modules/onboarding/walkthrough-store";

type TourStep = Readonly<{
  title: string;
  detail: string;
  href: string;
  target: string;
  action: string;
}>;

const guideSteps: Record<UserRole, TourStep[]> = {
  customer: [
    { title: "Welcome to the customer demo", detail: "This short tour covers discovery, booking requests, simulated checkout, reviews, and notifications. Use Next step to continue; the highlighted area marks the tool being described. Minimize or skip this card whenever you like, or open the full demo guide for a screen-by-screen map.", href: "/customer/dashboard", target: "customer-overview", action: "Start with the customer overview" },
    { title: "Start with service discovery", detail: "Search by service or filter by category. Open a sample service card to compare its scope, provider profile, location, and example price.", href: "/explore", target: "customer-discovery", action: "Open service discovery" },
    { title: "Review a service", detail: "Check the sample provider, service details, and price. All profiles and listings are synthetic examples, not real endorsements.", href: "/services/listing_home_01", target: "customer-service", action: "Open the sample service" },
    { title: "Send a booking request", detail: "Choose today or a future date, add optional notes, then submit. This creates a request only; it does not charge you.", href: "/services/listing_home_01", target: "customer-booking-request", action: "Go to the booking form" },
    { title: "Track the request", detail: "Your booking appears here with its status and activity history. To test the full journey, use Exit demo role → Service provider → Requests to accept it, then return here as Customer.", href: "/customer/bookings", target: "customer-bookings", action: "View your bookings" },
    { title: "Try checkout and review", detail: "For an accepted booking, start checkout and choose a simulated success or failure. After the provider marks the service complete, you can leave a sample review.", href: "/customer/bookings", target: "customer-bookings", action: "Return to your bookings" },
    { title: "Inspect the transaction record", detail: "Review the saved transaction amount, status, and fee snapshot. Only successful simulated payments contribute to demo revenue; no money moves.", href: "/customer/transactions", target: "customer-transactions", action: "View transaction history" },
    { title: "Follow marketplace updates", detail: "Booking, payment, completion, and review events appear in your notifications. This is local demo activity, not email or push delivery.", href: "/customer/notifications", target: "customer-notifications", action: "Open notifications" },
  ],
  provider: [
    { title: "Welcome to the provider demo", detail: "This short tour covers your listings, incoming requests, service progress, earnings, and activity. Use Next step to continue; the highlighted area marks the tool being described. You can minimize, skip, or restart this card at any time.", href: "/provider/dashboard", target: "provider-overview", action: "Start with the provider overview" },
    { title: "Review your service listings", detail: "Edit sample service details, pause a listing, change availability, or add a new synthetic listing for this browser demo.", href: "/provider/services", target: "provider-services", action: "Manage services" },
    { title: "Respond to booking requests", detail: "Open a pending request to review the customer’s date and notes. Accepting or declining updates the shared demo booking record.", href: "/provider/bookings", target: "provider-requests", action: "Review requests" },
    { title: "Move confirmed work forward", detail: "The customer must complete simulated checkout first. Switch to Customer to do that, then return to Requests and mark the confirmed service in progress and complete.", href: "/provider/bookings", target: "provider-requests", action: "Update a booking" },
    { title: "Understand your earnings", detail: "Earnings come only from successful simulated transactions and use the fee snapshot saved when checkout began. No money is transferred.", href: "/provider/earnings", target: "provider-earnings", action: "View earnings" },
    { title: "Keep up with activity", detail: "Requests, payment outcomes, service changes, and reviews appear in this role’s activity feed. Use Exit demo role to explore the customer or admin side.", href: "/provider/notifications", target: "provider-notifications", action: "Open notifications" },
  ],
  admin: [
    { title: "Welcome to the administrator demo", detail: "This short tour covers the marketplace overview, synthetic provider review, booking operations, service charges, and the activity trail. Use Next step to continue; the highlighted area marks the tool being described. The full demo guide holds the complete feature map.", href: "/admin/dashboard", target: "admin-overview", action: "Start with the admin overview" },
    { title: "Read the marketplace overview", detail: "The dashboard summarizes synthetic users, providers, bookings, and platform revenue from successful simulated transactions.", href: "/admin/dashboard", target: "admin-overview", action: "View the overview" },
    { title: "Review synthetic provider profiles", detail: "Set each sample profile to pending, approved, or rejected. These controls demonstrate an admin workflow only; they do not verify real people or documents.", href: "/admin/providers", target: "admin-provider-review", action: "Review providers" },
    { title: "Find and monitor bookings", detail: "Search by reference, service, customer, or provider. Filter by lifecycle status and cancel only bookings allowed by the demo rules.", href: "/admin/bookings", target: "admin-booking-monitoring", action: "Open booking operations" },
    { title: "Configure service charges", detail: "Choose who pays a percentage or fixed fee. The preview updates the example breakdown; saved settings apply to future simulated checkouts only.", href: "/admin/settings", target: "admin-fees", action: "Open fee settings" },
    { title: "Inspect the activity trail", detail: "Review role-targeted booking, payment, service, review, and provider-review events generated by demo actions in this browser.", href: "/admin/notifications", target: "admin-activity", action: "View activity" },
  ],
};

type GuidedWalkthroughProps = Readonly<{ role: UserRole; identity: DemoIdentity; publicPlacement?: boolean }>;

function parseSnapshot(snapshot: string): { step: number; dismissed: boolean } {
  try {
    const parsed: unknown = JSON.parse(snapshot);
    if (typeof parsed === "object" && parsed !== null && "step" in parsed && "dismissed" in parsed &&
      Number.isSafeInteger(parsed.step) && typeof parsed.dismissed === "boolean") {
      return { step: Number(parsed.step), dismissed: parsed.dismissed };
    }
  } catch {
    // The safe default starts the tour for a first-time demo identity.
  }
  return { step: 0, dismissed: false };
}

export function GuidedWalkthrough({ role, identity, publicPlacement = false }: GuidedWalkthroughProps) {
  const pathname = usePathname();
  const subscribe = useCallback((listener: () => void) => subscribeWalkthrough(identity, listener), [identity]);
  const getSnapshot = useCallback(() => getWalkthroughSnapshot(identity), [identity]);
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, () => "{\"step\":0,\"dismissed\":false}");
  const [collapsed, setCollapsed] = useState(publicPlacement);
  const progress = parseSnapshot(snapshot);
  const steps = guideSteps[role];
  const stepIndex = Math.min(progress.step, steps.length - 1);
  const current = steps[stepIndex]!;
  const targetIsOnPage = pathname === current.href;

  useEffect(() => {
    if (progress.dismissed || !targetIsOnPage) return;
    const target = document.querySelector<HTMLElement>(`[data-tour="${current.target}"]`);
    if (!target) return;
    const previousTabIndex = target.getAttribute("tabindex");
    target.dataset.tourActive = "true";
    target.setAttribute("tabindex", "-1");
    target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    target.focus({ preventScroll: true });
    return () => {
      delete target.dataset.tourActive;
      if (previousTabIndex === null) target.removeAttribute("tabindex");
      else target.setAttribute("tabindex", previousTabIndex);
    };
  }, [current.target, pathname, progress.dismissed, targetIsOnPage]);

  function moveTo(step: number) {
    setWalkthroughStep(identity, step);
  }

  function focusCurrentSection() {
    const target = document.querySelector<HTMLElement>(`[data-tour="${current.target}"]`);
    target?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    target?.focus({ preventScroll: true });
  }

  if (progress.dismissed) {
    return <button className={`walkthrough-reopen${publicPlacement ? " public-placement" : ""}`} type="button" onClick={() => resetWalkthrough(identity)}><BookOpen size={14} /> Start role tour again</button>;
  }

  return (
    <aside className={`walkthrough-card${publicPlacement ? " public-placement" : ""}${collapsed ? " is-collapsed" : ""}`} aria-label={`${role} step-by-step platform tour`} aria-live="polite">
      <div className="walkthrough-topline">
        <Badge variant="info">{role.toUpperCase()} TOUR · STEP {stepIndex + 1} OF {steps.length}</Badge>
        <button type="button" className="walkthrough-collapse" onClick={() => setCollapsed((value) => !value)} aria-label={collapsed ? "Expand the guided tour" : "Minimize the guided tour"} aria-expanded={!collapsed}>{collapsed ? <ChevronUp size={15} /> : <ChevronDown size={15} />}</button>
        <button type="button" className="walkthrough-dismiss" onClick={() => dismissWalkthrough(identity)} aria-label="Skip and close the guided tour"><X size={15} /></button>
      </div>
      {collapsed ? <><strong className="walkthrough-mini-title">{current.title}</strong><small className="walkthrough-mini-hint">Open for step-by-step guidance</small></> : <>
        <div className="walkthrough-progress" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }} aria-hidden="true">{steps.map((tourStep, index) => <span className={index <= stepIndex ? "complete" : ""} key={tourStep.target + index} />)}</div>
        <div className="walkthrough-copy">
          <strong>{current.title}</strong>
          <p>{current.detail}</p>
          {!targetIsOnPage && <small>The tour will take you to the relevant workspace section.</small>}
        </div>
        {targetIsOnPage
          ? <button type="button" className="walkthrough-destination" onClick={focusCurrentSection}>Focus highlighted section <ArrowRight size={14} /></button>
          : <Link className="walkthrough-destination" href={current.href}>{current.action} <ArrowRight size={14} /></Link>}
        <div className="walkthrough-controls">
          <button type="button" className="quiet-action" disabled={stepIndex === 0} onClick={() => moveTo(stepIndex - 1)}><ArrowLeft size={13} /> Previous</button>
          {stepIndex < steps.length - 1
            ? <button type="button" className="primary-action" onClick={() => moveTo(stepIndex + 1)}>Next step <ArrowRight size={13} /></button>
            : <button type="button" className="primary-action" onClick={() => dismissWalkthrough(identity)}><Check size={14} /> Finish tour</button>}
        </div>
        <Link className="walkthrough-guide-link" href="/guide">Open the full demo guide: every screen explained <ArrowRight size={13} /></Link>
      </>}
    </aside>
  );
}
