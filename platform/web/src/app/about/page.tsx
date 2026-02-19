import Link from "next/link";
import { Section } from "@/components/layout/Section";

export const metadata = {
  title: "About",
  description:
    "Purpose, scope, method, and boundaries of the Foundation Architect Institute.",
};

export default function AboutPage() {
  return (
    <div className="pb-16 lg:pb-24">
      {/* Hero */}
      <section className="pt-16 lg:pt-24 border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-6 pb-12 lg:pb-16">
          <p className="text-xs font-medium tracking-[0.18em] text-neutral-500 uppercase">
            About
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-[1.08] font-semibold tracking-tight text-neutral-900 lg:text-5xl">
            Institutional systems architecture, made explicit.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-700">
            The Foundation Architect Institute develops definitions, models, and reference architectures that help
            leaders design institutions that remain legible over time—under growth, pressure, and succession.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/canon"
              className="inline-flex items-center justify-center border border-neutral-300 px-4 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-50"
            >
              Read the Canon
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-neutral-700 hover:text-neutral-900"
            >
              Contact
            </Link>
          </div>

          <p className="mt-6 text-[11px] leading-relaxed text-neutral-500 max-w-3xl">
            FAI is an institute, not a blog: entries are versioned, bounded, and designed to be implemented and audited.
          </p>
        </div>
      </section>

      {/* What we do */}
      <Section eyebrow="Purpose" title="What we do" border="none">
        <ul className="grid gap-3 text-xs leading-relaxed text-neutral-800 sm:grid-cols-3">
          <li className="border border-neutral-200 bg-neutral-50 px-4 py-4">
            <div className="font-semibold text-neutral-900">Governance</div>
            <div className="mt-1 text-neutral-700">
              Decision hygiene, charters, constitutional layering, boundary clarity.
            </div>
          </li>
          <li className="border border-neutral-200 bg-neutral-50 px-4 py-4">
            <div className="font-semibold text-neutral-900">Structure</div>
            <div className="mt-1 text-neutral-700">
              Roles, topology, system boundaries, operational coherence.
            </div>
          </li>
          <li className="border border-neutral-200 bg-neutral-50 px-4 py-4">
            <div className="font-semibold text-neutral-900">Authority</div>
            <div className="mt-1 text-neutral-700">
              Signal integrity, legitimacy patterns, long-horizon alignment.
            </div>
          </li>
        </ul>

        <p className="mt-5 text-[11px] leading-relaxed text-neutral-600">
          Output format: canonical definitions, diagrams, layered models, and reference architectures suitable for
          implementation and maintenance.
        </p>
      </Section>

      {/* Method */}
      <Section eyebrow="Method" title="How we publish" border="dashed">
        <ul className="list-disc pl-5 text-xs leading-relaxed text-neutral-700">
          <li>
            <span className="font-semibold text-neutral-900">Definitions first:</span> terms, primitives, and boundary
            conditions.
          </li>
          <li>
            <span className="font-semibold text-neutral-900">Models second:</span> layers, invariants, and diagrams that
            remain stable under pressure.
          </li>
          <li>
            <span className="font-semibold text-neutral-900">Architectures third:</span> implementable reference designs
            for real institutions.
          </li>
          <li>
            <span className="font-semibold text-neutral-900">Verification always:</span> clarity, internal consistency,
            and auditability.
          </li>
        </ul>

        <p className="mt-5 text-[11px] leading-relaxed text-neutral-600">
          The canon is designed to be referenced like engineering documentation: versioned, bounded, and maintained.
        </p>
      </Section>

      {/* Boundaries */}
      <Section eyebrow="Boundaries" title="What we do not do" border="solid">
        <ul className="list-disc pl-5 text-xs leading-relaxed text-neutral-700">
          <li>Short-term hype cycles or trend-driven “thought leadership.”</li>
          <li>Generic productivity content detached from institutional realities.</li>
          <li>Loose frameworks without definitions, boundaries, or verification discipline.</li>
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/canon"
            className="inline-flex items-center justify-center border border-neutral-300 px-4 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-50"
          >
            Continue to canon index
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-neutral-700 hover:text-neutral-900"
          >
            Institutional contact
          </Link>
        </div>
      </Section>
    </div>
  );
}
