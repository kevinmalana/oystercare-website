import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://sapioos.com.au"),
  title: {
    default: "SapioOS — The CRM NDIS providers actually want to use",
    template: "%s | SapioOS",
  },
  description:
    "SapioOS is a CRM-led operating system for Australian NDIS providers. Manage referrals, intake, onboarding, and participant relationships before admin becomes chaos.",
  keywords: [
    "NDIS CRM",
    "NDIS software Australia",
    "NDIS provider software",
    "NDIS referral management",
    "NDIS intake",
    "NDIS onboarding",
  ],
  openGraph: {
    type: "website",
    url: "https://sapioos.com.au",
    siteName: "SapioOS",
    title: "SapioOS — The CRM NDIS providers actually want to use",
    description:
      "CRM-led NDIS operating system. Referrals, intake, onboarding, relationships, and risk intelligence for Australian providers.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SapioOS — The CRM NDIS providers actually want to use",
    description:
      "CRM-led NDIS operating system. Referrals, intake, onboarding, relationships, and risk intelligence for Australian providers.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU">
      <body>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
