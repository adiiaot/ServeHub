import type { Metadata } from "next";
import { PublicHeader } from "@/components/layout/public-header";
import { PublicFooter } from "@/components/layout/public-footer";
import { SignupWelcome } from "@/components/auth/signup-welcome";

export const metadata: Metadata = {
  title: "Welcome to your demo",
  description: "Your simulated ServeHub account is ready. Follow the suggested next steps for your role.",
};

export default function WelcomePage() {
  return (
    <main>
      <PublicHeader />
      <SignupWelcome />
      <PublicFooter />
    </main>
  );
}
