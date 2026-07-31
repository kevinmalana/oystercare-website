import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://oystercare.org.au"),
  title: {
    default: "Oyster Care — Person-centred NDIS support across NSW",
    template: "%s | Oyster Care",
  },
  description:
    "Oyster Care is a registered NDIS provider and registered charity supporting people with disability across Western Sydney, Central West NSW, and regional communities. We work with you, not just for you.",
  keywords: [
    "NDIS provider Western Sydney",
    "NDIS provider Central West NSW",
    "disability support NSW",
    "First Nations NDIS",
    "Closing the Gap",
    "IWYHS",
    "Oyster Care Foundation",
    "person-centred disability support",
  ],
  openGraph: {
    type: "website",
    url: "https://oystercare.org.au",
    siteName: "Oyster Care",
    title: "Oyster Care — Person-centred NDIS support across NSW",
    description:
      "Registered NDIS provider and charity supporting people with disability across Western Sydney, Central West NSW, and regional communities.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Oyster Care — Person-centred NDIS support across NSW",
    description:
      "Registered NDIS provider and charity supporting people with disability across NSW.",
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
