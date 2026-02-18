import Link from "next/link";
import { Section } from "@/components/layout/Section";

export default function MarketingHome() {
  return (
    <div className="pb-16 lg:pb-24">
      {/* Authority Hero (no top border) */}
      <section
        aria-labelledby="institutional-hero-title"
        className="pt-16 lg:pt-24 border-b border-neutral-200"
      >
        <div className="max-w-6xl mx-auto px-6 pb-12 lg:pb-16">
          <p className="text-xs font-medium tracking-[0.18em] text-neutral-500 uppercase">
            Institutional systems architecture
          </p>

          <h1
            id="institutional-hero-title"
            className="mt-4 max-w-3xl text-3xl leading-tight font-semibold tracking-tight text-neutral-900 lg:text-4xl"
          >
            Formation Architecture for leaders who build what lasts.
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-neutral-700">
            The Foundation Architect Institute develops research, models, and
            doctrine for long-horizon institutional design—governance, structure,
            and authority systems that remain legible over time.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/canon"
              className="inline-flex items-center justify-center border border-neutral-300 px-4 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-50"
            >
              Read the Canon
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-neutral-700 hover:text-neutral-900"
            >
              Institutional contact
            </Link>
          </div>
        </div>
      </section>

      {/* Institutional Brief */}
      <Section eyebrow="Brief" title="Institutional brief" border="none">
        <p className="max-w-3xl text-sm leading-relaxed text-neutral-800">
          The Institute focuses on making the invisible scaffolding of an
          institution explicit: boundaries, constitutional layers, authority
          flows, and decision hygiene. The output is a disciplined body of
          canonical documents and models that support durable execution.
        </p>

        <ul className="mt-6 grid gap-3 text-xs leading-relaxed text-neutral-800 sm:grid-cols-3">
          <li className="border border-neutral-200 bg-neutral-50 px-4 py-4">
            <div className="font-semibold text-neutral-900">Governance</div>
            <div className="mt-1 text-neutral-700">
              Decision systems, charters, boundary clarity, constitutional layers.
            </div>
          </li>
          <li className="border border-neutral-200 bg-neutral-50 px-4 py-4">
            <div className="font-semibold text-neutral-900">Structure</div>
            <div className="mt-1 text-neutral-700">
              Institutional stacks, role topology, operational coherence.
            </div>
          </li>
          <li className="border border-neutral-200 bg-neutral-50 px-4 py-4">
            <div className="font-semibold text-neutral-900">Authority</div>
            <div className="mt-1 text-neutral-700">
              Signal integrity, legitimacy patterns, long-horizon alignment.
            </div>
          </li>
        </ul>
      </Section>

      {/* Canon Preview */}
      <Section eyebrow="Canon" title="Canon preview">
        <div className="grid gap-4 sm:grid-cols-3">
          <Link
            href="/canon"
            className="block border border-neutral-200 px-5 py-5 hover:bg-neutral-50"
          >
            <div className="text-xs font-semibold text-neutral-900">
              Formation Architecture
            </div>
            <div className="mt-2 text-xs leading-relaxed text-neutral-700">
              Definitions, primitives, and field orientation.
            </div>
          </Link>

          <Link
            href="/canon"
            className="block border border-neutral-200 px-5 py-5 hover:bg-neutral-50"
          >
            <div className="text-xs font-semibold text-neutral-900">
              Institutional Stack Models
            </div>
            <div className="mt-2 text-xs leading-relaxed text-neutral-700">
              Governance layers, system boundaries, and role topology maps.
            </div>
          </Link>

          <Link
            href="/canon"
            className="block border border-neutral-200 px-5 py-5 hover:bg-neutral-50"
          >
            <div className="text-xs font-semibold text-neutral-900">
              Authority Signal Engineering
            </div>
            <div className="mt-2 text-xs leading-relaxed text-neutral-700">
              Canonical ownership, signal flow, and credibility scaffolding.
            </div>
          </Link>
        </div>

        <p className="mt-4 text-[11px] leading-relaxed text-neutral-600">
          The canon will expand in public increments. The homepage remains a
          stable index.
        </p>
      </Section>

      {/* Contact */}
      <Section id="contact" eyebrow="Contact" title="Institutional contact" border="dashed">
        <div className="grid gap-6 text-xs text-neutral-700 sm:grid-cols-3">
          <div>
            <div className="font-medium text-neutral-900">Correspondence</div>
            <p className="mt-1 leading-relaxed">
              Include your mandate, governance context, and time horizon.
            </p>
          </div>
          <div>
            <div className="font-medium text-neutral-900">Email</div>
            <p className="mt-1 leading-relaxed">contact@foundationarchitect.org</p>
          </div>
          <div>
            <div className="font-medium text-neutral-900">Scope</div>
            <p className="mt-1 leading-relaxed">
              Long-horizon institutions and stewardship problems.
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
