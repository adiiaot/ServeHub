import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";
import { DemoAccess } from "@/components/auth/demo-access";

export const metadata: Metadata = {
  title: "Choose a demo role",
  description: "Enter a synthetic ServeHub customer, provider, or administrator workspace.",
};

export default function DemoAccessPage() {
  return (
    <main>
      <PublicHeader />
      <section className="demo-page shell" aria-labelledby="demo-title">
        <div className="page-heading" data-reveal="true">
          <p className="eyebrow muted-eyebrow">A guided product demonstration</p>
          <h1 className="page-title" id="demo-title">Choose a way to explore.</h1>
          <p className="page-description">Choose a role to explore a complete side of the marketplace. No password or real personal information is required.</p>
        </div>
        <div className="demo-safety-note" data-reveal="true"><strong>Demo environment</strong><span>Changes are stored only in this browser. Payments and account access are simulated, not production-secure.</span></div>
        <div className="demo-signup-note" data-reveal="true"><div><strong>Want to see the signup flow?</strong><p>Create a simulated customer or provider account, try a Google or Apple sign-in, and get a personalized next-steps checklist.</p></div><Link href="/signup">Create a demo account <ArrowRight size={14} /></Link></div>
        <div className="demo-tour-note" data-reveal="true"><span><BookOpen size={17} aria-hidden="true" /></span><div><strong>New to ServeHub?</strong><p>A role-specific, step-by-step tour opens when you enter. It points out the key tools and explains what each action does. You can skip it anytime and restart it from your workspace.</p><Link className="text-link demo-guide-link" href="/guide">See the full demo guide — every feature and screen <ArrowRight size={14} /></Link></div></div>
        <DemoAccess />
      </section>
      <PublicFooter />
    </main>
  );
}
