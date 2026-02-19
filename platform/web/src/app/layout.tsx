import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

export const metadata: Metadata = {
  title: {
    default: "Foundation Architect Institute",
    template: "%s · Foundation Architect Institute",
  },
  description:
    "Institutional systems architecture for leaders who build what lasts. Governance frameworks. Structural clarity. Authority models.",
  metadataBase: new URL("https://foundationarchitect.org"),
  openGraph: {
    title: "Foundation Architect Institute",
    description:
      "Institutional systems architecture for leaders who build what lasts.",
    url: "https://foundationarchitect.org",
    siteName: "Foundation Architect Institute",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-neutral-50 text-neutral-900">
        <SiteHeader />
        <main className="bg-white">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

