import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, BriefcaseBusiness, ChartNoAxesCombined, CircleDollarSign, Compass, Database, ShieldCheck, UsersRound } from "lucide-react";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";
import { DemoResetButton } from "@/components/demo/demo-reset";

export const metadata: Metadata = {
  title: "Demo guide",
  description: "A step-by-step guide to every ServeHub demo feature, screen, and role.",
};

type RouteStep = Readonly<{ role: "Customer" | "Provider" | "Admin"; title: string; detail: string; href: string; action: string }>;

const routeSteps: RouteStep[] = [
  { role: "Customer", title: "Discover a service", detail: "Search by keyword or filter by category, then open any service card to compare scope, provider, location, and example price.", href: "/explore", action: "Open service discovery" },
  { role: "Customer", title: "Send a booking request", detail: "On the sample service page, use the booking form to pick today or a future date, add optional notes, and submit. A request is created without any charge.", href: "/services/listing_home_01", action: "Open the sample service" },
  { role: "Provider", title: "Accept the request", detail: "Use Exit demo role, enter the Service provider workspace, open Requests, and accept the pending booking.", href: "/provider/bookings", action: "Open provider requests" },
  { role: "Customer", title: "Run simulated checkout", detail: "Switch back to Customer, open My bookings, choose Start simulated checkout, and pick a successful or failed payment outcome.", href: "/customer/bookings", action: "Open my bookings" },
  { role: "Provider", title: "Complete the service", detail: "Return as Provider and move the confirmed booking through In progress to Completed.", href: "/provider/bookings", action: "Update the booking" },
  { role: "Customer", title: "Review and verify the trail", detail: "As Customer, leave a sample review, then check Transactions for the saved payment record and Notifications for the event history.", href: "/customer/bookings", action: "Review the booking" },
  { role: "Provider", title: "Inspect earnings", detail: "Open Earnings to see revenue from successful simulated transactions, then review the provider activity feed.", href: "/provider/earnings", action: "View provider earnings" },
  { role: "Admin", title: "Explore marketplace operations", detail: "Switch to Administrator to review the overview, provider review states, booking search and filters, fee settings, transactions, and the cross-role activity trail.", href: "/admin/dashboard", action: "Open the admin console" },
];

type WorkspaceItem = Readonly<{ label: string; detail: string }>;

const workspaces: ReadonlyArray<{ role: string; description: string; icon: typeof UsersRound; items: WorkspaceItem[]; href: string }> = [
  {
    role: "Customer workspace",
    description: "Find work, request it, pay in simulation, and keep the record.",
    icon: UsersRound,
    href: "/demo#customer-demo",
    items: [
      { label: "Overview", detail: "At-a-glance booking count, spend, and recent activity." },
      { label: "My bookings", detail: "Every request with its status, activity timeline, checkout, and review controls." },
      { label: "Transactions", detail: "Simulated payment records and their outcomes." },
      { label: "Notifications", detail: "Booking, payment, completion, and review events from this browser." },
      { label: "Profile", detail: "The synthetic demo account details." },
    ],
  },
  {
    role: "Provider workspace",
    description: "Maintain listings, respond to work, and read the numbers.",
    icon: BriefcaseBusiness,
    href: "/demo#provider-demo",
    items: [
      { label: "Overview", detail: "Workload, completed jobs, and earnings summary." },
      { label: "My services", detail: "Edit details, change availability, pause a listing, or add a new sample listing." },
      { label: "Requests", detail: "Accept or decline requests, then move confirmed work forward." },
      { label: "Earnings", detail: "Income from successful simulated transactions and fee snapshots." },
      { label: "Notifications", detail: "New requests, payment outcomes, service changes, and reviews." },
      { label: "Profile", detail: "The synthetic provider identity." },
    ],
  },
  {
    role: "Admin console",
    description: "See the whole marketplace and adjust the rules.",
    icon: ChartNoAxesCombined,
    href: "/demo#admin-demo",
    items: [
      { label: "Overview", detail: "Marketplace totals for users, providers, bookings, and revenue." },
      { label: "Users", detail: "The sample customer and provider accounts." },
      { label: "Providers", detail: "Set synthetic profiles to pending, approved, or rejected." },
      { label: "Categories", detail: "The service taxonomy used across discovery." },
      { label: "Bookings", detail: "Search by reference, service, person, or status; cancel where the demo rules allow." },
      { label: "Transactions", detail: "The simulated payment ledger." },
      { label: "Activity", detail: "Role-targeted events generated by demo actions." },
      { label: "Fee settings", detail: "Choose a customer-paid fee or provider commission and preview the split." },
    ],
  },
];

export default function DemoGuidePage() {
  return (
    <main>
      <PublicHeader />

      <section className="guide-page shell" aria-labelledby="guide-title">
        <div className="guide-intro" data-reveal="true">
          <p className="eyebrow muted-eyebrow"><Compass size={14} aria-hidden="true" /> Demo guide</p>
          <h1 className="page-title" id="guide-title">How to use this demo.</h1>
          <p className="page-description">
            ServeHub is a working front-end demonstration of a service marketplace. This page shows the recommended route
            through every feature, where each screen lives, and how the three roles hand work to each other. Allow about
            ten minutes for the full route.
          </p>
        </div>

        <div className="guide-facts" data-reveal-stagger="true">
          <article className="guide-fact" data-reveal="true">
            <span className="guide-fact-icon"><Database size={18} aria-hidden="true" /></span>
            <strong>Everything is sample data</strong>
            <p>Accounts, listings, bookings, reviews, and payments are synthetic. Records are stored in this browser only.</p>
          </article>
          <article className="guide-fact" data-reveal="true">
            <span className="guide-fact-icon"><UsersRound size={18} aria-hidden="true" /></span>
            <strong>One browser, three roles</strong>
            <p>Use Exit demo role to move between Customer, Provider, and Administrator. Each role sees a different workspace.</p>
          </article>
          <article className="guide-fact" data-reveal="true">
            <span className="guide-fact-icon"><BookOpen size={18} aria-hidden="true" /></span>
            <strong>A tour opens with each role</strong>
            <p>The step-by-step tour highlights the next tool, explains the action, and can be minimized, skipped, or restarted.</p>
          </article>
        </div>

        <div className="guide-signup-callout" data-reveal="true">
          <div>
            <strong>New here? Start with signup.</strong>
            <p>Create a simulated customer or provider account to see the signup form, Google and Apple sign-in, and a personalized next-steps checklist before exploring the route below.</p>
          </div>
          <Link href="/signup">Try the signup flow <ArrowRight size={14} /></Link>
        </div>

        <section className="guide-section" aria-labelledby="route-title">
          <h2 id="route-title" data-reveal="true">The recommended route</h2>
          <p className="guide-section-lead" data-reveal="true">Follow the steps in order to see the complete customer-to-provider-to-admin journey. Every link opens the right screen.</p>
          <ol className="guide-route" data-reveal-stagger="true">
            {routeSteps.map((step, index) => (
              <li data-reveal="true" key={step.title}>
                <span className="guide-route-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div className="guide-route-copy">
                  <span className={`guide-chip guide-chip-${step.role.toLowerCase()}`}>{step.role}</span>
                  <strong>{step.title}</strong>
                  <p>{step.detail}</p>
                </div>
                <Link className="guide-route-link" href={step.href}>{step.action} <ArrowRight size={14} /></Link>
              </li>
            ))}
          </ol>
        </section>

        <section className="guide-section" aria-labelledby="workspaces-title">
          <h2 id="workspaces-title" data-reveal="true">Where everything lives</h2>
          <p className="guide-section-lead" data-reveal="true">Each workspace has its own navigation. This is what you will find in each one.</p>
          <div className="guide-workspaces" data-reveal-stagger="true">
            {workspaces.map(({ role, description, icon: Icon, items, href }) => (
              <article className="guide-workspace" data-reveal="true" key={role}>
                <span className="guide-workspace-icon"><Icon size={19} aria-hidden="true" /></span>
                <h3>{role}</h3>
                <p>{description}</p>
                <ul>
                  {items.map((item) => (
                    <li key={item.label}><strong>{item.label}</strong><span>{item.detail}</span></li>
                  ))}
                </ul>
                <Link className="text-link" href={href}>Enter this role <ArrowRight size={14} /></Link>
              </article>
            ))}
          </div>
        </section>

        <section className="guide-section" aria-labelledby="tips-title">
          <h2 id="tips-title" data-reveal="true">Good to know</h2>
          <div className="guide-tips" data-reveal-stagger="true">
            <div className="guide-tip" data-reveal="true">
              <span className="guide-tip-icon"><ShieldCheck size={17} aria-hidden="true" /></span>
              <div><strong>Nothing is charged or sent</strong><p>Checkout is a simulation with a success or failure choice. No payment provider, email, or notification service is connected.</p></div>
            </div>
            <div className="guide-tip" data-reveal="true">
              <span className="guide-tip-icon"><BookOpen size={17} aria-hidden="true" /></span>
              <div><strong>Lost the tour?</strong><p>After skipping the tour, open any workspace to find the Start role tour again button. Each role remembers its own progress.</p></div>
            </div>
            <div className="guide-tip" data-reveal="true">
              <span className="guide-tip-icon"><CircleDollarSign size={17} aria-hidden="true" /></span>
              <div><strong>Keep the same browser</strong><p>All demo records live in local storage for this browser profile. A different browser or a cleared cache starts from the original sample data.</p></div>
            </div>
          </div>
          <div className="guide-startover" data-reveal="true">
            <div><strong>Want a clean slate?</strong><p>Restore the original sample records before another walkthrough.</p></div>
            <DemoResetButton />
          </div>
        </section>

        <div className="guide-cta" data-reveal="true">
          <Link className="primary-action guide-cta-primary" href="/demo">Choose a role and start <ArrowRight size={15} /></Link>
          <Link className="quiet-action" href="/explore">Browse the marketplace first</Link>
        </div>
      </section>

      <PublicFooter />
    </main>
  );
}
