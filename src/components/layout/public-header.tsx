"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Compass } from "lucide-react";
import { GuidedWalkthrough } from "@/components/dashboard/guided-walkthrough";
import { useDemoSession } from "@/hooks/use-demo-session";

export function PublicHeader() {
  const pathname = usePathname();
  const identity = useDemoSession().identity;

  return (
    <>
      <header className="site-header shell">
        <Link aria-label="ServeHub home" className="brand" href="/">
          <span className="brand-mark" aria-hidden="true"><Compass size={20} strokeWidth={2.2} /></span>
          <span>servehub</span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/explore">Explore services</Link>
          <Link href="/#how-it-works">How it works</Link>
          <Link href="/guide">Demo guide</Link>
        </nav>

      <Link className="nav-cta" href={identity ? `/${identity.role}/dashboard` : "/signup"}>
        {identity ? "Open my workspace" : "Get started"} <ArrowRight size={16} />
        </Link>
      </header>
      {identity && pathname !== "/demo" && pathname !== "/signup" && pathname !== "/welcome" && <div className="public-tour-shell shell"><GuidedWalkthrough role={identity.role} identity={identity} publicPlacement /></div>}
    </>
  );
}
