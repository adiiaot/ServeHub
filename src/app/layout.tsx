import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { ScrollExperience } from "@/components/shared/scroll-experience";
import "lenis/dist/lenis.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  applicationName: "ServeHub",
  title: {
    default: "ServeHub — Services, thoughtfully connected",
    template: "%s | ServeHub",
  },
  description:
    "Explore sample service listings and connected customer, provider, and admin journeys in the ServeHub marketplace demonstration.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icons/servehub.svg", type: "image/svg+xml" },
      { url: "/icons/servehub-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/icons/servehub-180.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body><ScrollExperience>{children}</ScrollExperience></body>
    </html>
  );
}
