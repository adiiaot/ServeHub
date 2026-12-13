"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, BriefcaseBusiness, ShieldCheck, UserRound } from "lucide-react";
import { BrowserDemoSessionStore, listDemoAccounts, selectDemoIdentity } from "@/modules/authentication/demo-auth";
import { seedDemoDataset } from "@/data/seed";
import type { UserRole } from "@/types/domain";

const roleOptions: { role: UserRole; label: string; description: string; icon: typeof UserRound; href: string }[] = [
  { role: "customer", label: "Customer", description: "Find a service, request a booking, and follow simulated checkout.", icon: UserRound, href: "/customer/dashboard" },
  { role: "provider", label: "Service provider", description: "Manage listings, respond to requests, and review demo earnings.", icon: BriefcaseBusiness, href: "/provider/dashboard" },
  { role: "admin", label: "Administrator", description: "Review sample providers, bookings, service charges, and activity.", icon: ShieldCheck, href: "/admin/dashboard" },
];

export function DemoAccess() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const sessionStore = new BrowserDemoSessionStore();

  function enterDemo(userId: string, href: string) {
    try {
      sessionStore.write(selectDemoIdentity(seedDemoDataset, userId));
      router.push(href);
    } catch {
      setMessage("Demo access could not be saved in this browser session. Check browser storage settings and try again.");
    }
  }

  return (
    <div className="demo-access" data-reveal-stagger="true">
      {roleOptions.map(({ role, label, description, icon: Icon, href }) => {
        const accounts = listDemoAccounts(seedDemoDataset, role);
        return (
          <section className="demo-role-card" data-reveal="true" id={`${role}-demo`} key={role}>
            <div className="demo-role-icon"><Icon size={20} /></div>
            <div className="demo-role-copy">
              <h2>{label}</h2>
              <p>{description}</p>
              {accounts.map((account) => (
                <button className="demo-enter-button" type="button" aria-label={`Enter ${label} demo as ${account.displayName}`} onClick={() => enterDemo(account.id, href)} key={account.id}>
                  <span><strong>{account.displayName}</strong><small>{account.email}</small></span>
                  <ArrowRight size={17} />
                </button>
              ))}
            </div>
          </section>
        );
      })}
      {message && <p className="form-error" role="alert">{message}</p>}
    </div>
  );
}
