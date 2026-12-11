import type { Metadata } from "next";
import { PublicHeader } from "@/components/layout/public-header";
import { PublicFooter } from "@/components/layout/public-footer";
import { SignupForm } from "@/components/auth/signup-form";

export const metadata: Metadata = {
  title: "Create a demo account",
  description: "Try the simulated ServeHub sign-up flow as a customer or service provider.",
};

export default function SignupPage() {
  return (
    <main>
      <PublicHeader />
      <section className="signup-page shell">
        <SignupForm />
      </section>
      <PublicFooter />
    </main>
  );
}
