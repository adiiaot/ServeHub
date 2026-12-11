"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  BarChart3,
  Bell,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  CircleDollarSign,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Settings2,
  UsersRound,
} from "lucide-react";
import { useEffect } from "react";
import { BrowserDemoSessionStore } from "@/modules/authentication/demo-auth";
import type { UserRole } from "@/types/domain";
import { useDemoSession } from "@/hooks/use-demo-session";
import { useDemoData } from "@/hooks/use-demo-data";
import { GuidedWalkthrough } from "@/components/dashboard/guided-walkthrough";

type WorkspaceLink = { href: string; label: string; icon: typeof LayoutDashboard };

const workspaceLinks: Record<UserRole, WorkspaceLink[]> = {
  customer: [
    { href: "/customer/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/customer/bookings", label: "My bookings", icon: CalendarDays },
    { href: "/customer/transactions", label: "Transactions", icon: CircleDollarSign },
    { href: "/customer/notifications", label: "Notifications", icon: Bell },
    { href: "/customer/profile", label: "Profile", icon: UsersRound },
  ],
  provider: [
    { href: "/provider/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/provider/services", label: "My services", icon: BriefcaseBusiness },
    { href: "/provider/bookings", label: "Requests", icon: CalendarDays },
    { href: "/provider/earnings", label: "Earnings", icon: CircleDollarSign },
    { href: "/provider/notifications", label: "Notifications", icon: Bell },
    { href: "/provider/profile", label: "Profile", icon: UsersRound },
  ],
  admin: [
    { href: "/admin/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/admin/users", label: "Users", icon: UsersRound },
    { href: "/admin/providers", label: "Providers", icon: BriefcaseBusiness },
    { href: "/admin/categories", label: "Categories", icon: Building2 },
    { href: "/admin/bookings", label: "Bookings", icon: ClipboardList },
    { href: "/admin/transactions", label: "Transactions", icon: BarChart3 },
    { href: "/admin/notifications", label: "Activity", icon: Bell },
    { href: "/admin/settings", label: "Fee settings", icon: Settings2 },
  ],
};

const roleLabels: Record<UserRole, string> = {
  customer: "Customer workspace",
  provider: "Provider workspace",
  admin: "Administrator console",
};

type WorkspaceShellProps = Readonly<{
  role: UserRole;
  title: string;
  description?: string;
  children: ReactNode;
}>;

export function WorkspaceShell({ role, title, description, children }: WorkspaceShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const session = useDemoSession();
  const dataset = useDemoData();
  const { identity, ready } = session;
  const account = identity && dataset.users.find((user) => user.id === identity.userId);

  useEffect(() => {
    if (ready && (!identity || identity.role !== role || !account?.isActive)) {
      router.replace("/demo");
    }
  }, [ready, identity, account?.isActive, role, router]);

  function signOut() {
    try { new BrowserDemoSessionStore().clear(); } catch { /* Leave demo records untouched if browser storage is unavailable. */ }
    router.replace("/demo");
  }

  if (!ready || !identity || identity.role !== role || !account?.isActive) {
    return <main className="workspace-loading" aria-live="polite">Opening the synthetic demo workspace…</main>;
  }

  const links = workspaceLinks[role];
  const activeLink = links.find((link) => pathname === link.href || pathname?.startsWith(`${link.href}/`)) ?? links[0];

  return (
    <div className="workspace-shell">
      <aside className="workspace-sidebar">
        <Link className="workspace-brand" href="/">
          <span className="brand-mark"><Building2 size={18} /></span>
          <span>servehub<small>DEMO WORKSPACE</small></span>
        </Link>
        <p className="workspace-role-label">{roleLabels[role]}</p>
        <nav className="workspace-nav" aria-label={`${roleLabels[role]} navigation`}>
          {links.map(({ href, label, icon: Icon }) => {
            const active = activeLink?.href === href;
            return (
              <Link className={`workspace-nav-link${active ? " active" : ""}`} href={href} key={href} aria-current={active ? "page" : undefined}>
                <Icon size={17} /> <span>{label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="workspace-sidebar-bottom">
          <Link className="marketplace-shortcut" href="/guide"><span>Demo guide</span> <BookOpen size={15} /></Link>
          <Link className="marketplace-shortcut" href="/explore">View marketplace <ArrowUpRight size={15} /></Link>
          <button type="button" className="workspace-logout" onClick={signOut}><LogOut size={16} /> Exit demo role</button>
        </div>
      </aside>

      <div className="workspace-main-column">
        <header className="workspace-topbar">
          <div className="workspace-mobile-brand"><span className="brand-mark"><Building2 size={17} /></span> ServeHub</div>
          <label className="workspace-mobile-nav-label">
            <span className="sr-only">Workspace navigation</span>
            <select value={activeLink?.href ?? ""} onChange={(event) => router.push(event.target.value)}>
              {links.map((link) => <option value={link.href} key={link.href}>{link.label}</option>)}
            </select>
          </label>
          <button type="button" className="workspace-mobile-exit" onClick={signOut} aria-label="Exit this demo role and switch roles"><LogOut size={15} /></button>
          <div className="workspace-user">
            <span className="workspace-user-name">{identity.displayName}</span>
            <span className="workspace-user-role">{role}</span>
          </div>
        </header>
        <main className="workspace-content">
          <div className="workspace-page-heading">
            <div><p className="eyebrow muted-eyebrow">{roleLabels[role]}</p><h1>{title}</h1>{description && <p>{description}</p>}</div>
            <span className="simulated-label">SIMULATED DATA</span>
          </div>
          <GuidedWalkthrough role={role} identity={identity} />
          {children}
        </main>
      </div>
    </div>
  );
}
