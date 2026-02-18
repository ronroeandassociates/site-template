"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/canon", label: "Canon" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-xs font-semibold tracking-[0.18em] uppercase text-neutral-900 hover:text-neutral-700"
        >
          Foundation Architect Institute
        </Link>

        <nav className="flex items-center gap-6">
          {nav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  "text-xs font-semibold",
                  active ? "text-neutral-900" : "text-neutral-600 hover:text-neutral-900",
                ].join(" ")}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}

          <Link
            href="/canon"
            className="inline-flex items-center justify-center border border-neutral-300 px-3 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-50"
          >
            Read the Canon
          </Link>
        </nav>
      </div>
    </header>
  );
}
