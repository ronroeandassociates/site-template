import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

/**
 * Institutional Typography System
 * -------------------------------
 * Geist Sans = primary institutional reading font
 * Geist Mono = diagrams / code / technical references
 */

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * Institutional Metadata
 * -----------------------
 * This becomes your global SEO authority layer.
 * Keep language institutional, not marketing-heavy.
 */

export const metadata: Metadata = {
  title: {
    default: "Foundation Architect Institute",
    template: "%s | Foundation Architect Institute",
  },
  description:
    "Institutional systems architecture and Formation Architecture research. Governance frameworks, structural clarity, and durable institutional design.",
  metadataBase: new URL("https://foundationarchitect.org"),
  openGraph: {
    title: "Foundation Architect Institute",
    description:
      "Institutional systems architecture for leaders who build what lasts.",
    url: "https://foundationarchitect.org",
    siteName: "Foundation Architect Institute",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`
          ${geistSans.variable}
          ${geistMono.variable}
          font-sans
          antialiased
          bg-white
          text-neutral-900
        `}
      >
        <div className="min-h-screen flex flex-col">
          {/* Global Navigation */}
          <header className="border-b border-neutral-200">
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
              <Link
                href="/"
                className="text-sm tracking-wide font-semibold hover:text-neutral-700"
              >
                Foundation Architect Institute
              </Link>

              <nav aria-label="Primary" className="flex items-center gap-5">
                <Link
                  href="/canon"
                  className="text-xs font-semibold text-neutral-700 hover:text-neutral-900"
                >
                  Canon
                </Link>
                <Link
                  href="/research"
                  className="text-xs font-semibold text-neutral-700 hover:text-neutral-900"
                >
                  Research
                </Link>
                <Link
                  href="/#contact"
                  className="text-xs font-semibold text-neutral-700 hover:text-neutral-900"
                >
                  Contact
                </Link>
              </nav>
            </div>
          </header>

          <main className="flex-1">{children}</main>

          <footer className="border-t border-neutral-200">
            <div className="max-w-6xl mx-auto px-6 py-8 text-xs text-neutral-600 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>© {new Date().getFullYear()} Foundation Architect Institute</div>
              <div className="text-neutral-500">
                Operated by Roe &amp; Associates, LLC • IP under W.L. Roe International Holdings, LLC
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
