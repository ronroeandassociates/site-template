import Link from "next/link";
import { Section } from "@/components/layout/Section";

export const metadata = {
  title: "Foundation Architect Institute",
  description:
    "Institutional systems architecture for leaders who build what lasts. Governance frameworks. Structural clarity. Authority models.",
};

export default function MarketingHome() {
  return (
    <div className="pb-16 lg:pb-24">
      {/* Hero */}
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
            The Foundation Architect Institute develops models, doctrine, and research for
            long-horizon institutional design—governance, structure, and authority systems
            that remain legible over time.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/canon"
              className="inline-flex items-center justify-center border border-neutral-300 px-4 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-50"
            >
              Read the Canon
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-neutral-700 hover:text-neutral-900"
            >
              Institutional scope
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-neutral-700 hover:text-neutral-900"
            >
              Contact
            </Link>
          </div>

          <p className="mt-6 text-[11px] leading-relaxed text-neutral-500 max-w-3xl">
            Operating premise: institutions collapse when their invisible scaffolding is not explicit.
            FAI makes the scaffolding visible—then designs it to endure.
          </p>
        </div>
      </section>

      {/* Institutional Brief */}
      <Section eyebrow="Brief" title="Institutional brief" border="none">
        <p className="max-w-3xl text-sm leading-relaxed text-neutral-800">
          FAI focuses on three durable layers: <span className="font-semibold text-neutral-900">governance</span>{" "}
          (decision systems), <span className="font-semibold text-neutral-900">structure</span>{" "}
          (roles and boundaries), and <span className="font-semibold text-neutral-900">authority</span>{" "}
          (signal integrity). The output is a disciplined canon of definitions, models, and reference
          architectures that support long-horizon execution.
        </p>

        <ul className="mt-6 grid gap-3 text-xs leading-relaxed text-neutral-800 sm:grid-cols-3">
          <li className="border border-neutral-200 bg-neutral-50 px-4 py-4">
            <div className="font-semibold text-neutral-900">Governance</div>
            <div className="mt-1 text-neutral-700">
              Charters, constitutional layers, boundary clarity, decision hygiene.
            </div>
          </li>
          <li className="border border-neutral-200 bg-neutral-50 px-4 py-4">
            <div className="font-semibold text-neutral-900">Structure</div>
            <div className="mt-1 text-neutral-700">
              Role topology, system boundaries, operational coherence, continuity.
            </div>
          </li>
          <li className="border border-neutral-200 bg-neutral-50 px-4 py-4">
            <div className="font-semibold text-neutral-900">Authority</div>
            <div className="mt-1 text-neutral-700">
              Legitimacy patterns, signal flow, credibility scaffolding over time.
            </div>
          </li>
        </ul>
      </Section>

      {/* Scope & Boundaries */}
      <Section eyebrow="Scope" title="What this Institute is (and is not)" border="dashed">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="border border-neutral-200 bg-neutral-50 px-5 py-5">
            <div className="text-xs font-semibold text-neutral-900">We are</div>
            <ul className="mt-3 list-disc pl-5 text-xs leading-relaxed text-neutral-700">
              <li>Field-definition work: terms, primitives, and boundaries.</li>
              <li>Reference architectures: models that can be implemented and audited.</li>
              <li>Long-horizon design: systems that remain legible under pressure and growth.</li>
            </ul>
          </div>

          <div className="border border-neutral-200 bg-neutral-50 px-5 py-5">
            <div className="text-xs font-semibold text-neutral-900">We are not</div>
            <ul className="mt-3 list-disc pl-5 text-xs leading-relaxed text-neutral-700">
              <li>Trend-driven productivity content.</li>
              <li>Vibes-based frameworks without definitions or verification.</li>
              <li>Short-term tactics detached from institutional realities.</li>
            </ul>
          </div>
        </div>

        <p className="mt-5 text-[11px] leading-relaxed text-neutral-600">
          The canon is designed to be referenced, implemented, and maintained—like engineering
          documentation for institutions.
        </p>
      </Section>

      {/* Canon Preview */}
      <Section eyebrow="Canon" title="Canon preview" border="solid">
        <div className="grid gap-4 sm:grid-cols-3">
          <Link
            href="/canon"
            className="block border border-neutral-200 px-5 py-5 hover:bg-neutral-50"
          >
            <div className="text-xs font-semibold text-neutral-900">Formation Architecture</div>
            <div className="mt-2 text-xs leading-relaxed text-neutral-700">
              Definitions, primitives, and field orientation.
            </div>
          </Link>

          <Link
            href="/canon"
            className="block border border-neutral-200 px-5 py-5 hover:bg-neutral-50"
          >
            <div className="text-xs font-semibold text-neutral-900">Institutional Stack Models</div>
            <div className="mt-2 text-xs leading-relaxed text-neutral-700">
              Governance layers, boundaries, and role topology maps.
            </div>
          </Link>

          <Link
            href="/canon"
            className="block border border-neutral-200 px-5 py-5 hover:bg-neutral-50"
          >
            <div className="text-xs font-semibold text-neutral-900">Authority Signal Engineering</div>
            <div className="mt-2 text-xs leading-relaxed text-neutral-700">
              Canonical ownership, signal flow, and credibility scaffolding.
            </div>
          </Link>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/canon"
            className="inline-flex items-center justify-center border border-neutral-300 px-4 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-50"
          >
            Open canon index
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-neutral-700 hover:text-neutral-900"
          >
            Request collaboration
          </Link>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" eyebrow="Contact" title="Institutional contact" border="dashed">
        <div className="grid gap-6 text-xs text-neutral-700 sm:grid-cols-3">
          <div className="border border-neutral-200 bg-neutral-50 px-4 py-4">
            <div className="font-medium text-neutral-900">Correspondence</div>
            <div className="mt-1">contact@foundationarchitect.org</div>
          </div>
          <div className="border border-neutral-200 bg-neutral-50 px-4 py-4">
            <div className="font-medium text-neutral-900">Primary interest</div>
            <div className="mt-1">Governance • Structure • Authority</div>
          </div>
          <div className="border border-neutral-200 bg-neutral-50 px-4 py-4">
            <div className="font-medium text-neutral-900">Response window</div>
            <div className="mt-1">As capacity permits</div>
          </div>
        </div>

        <p className="mt-5 text-[11px] leading-relaxed text-neutral-600">
          If you write, include: institutional context, current constraints, and desired horizon (6 months / 2 years / 10 years).
        </p>
      </Section>
    </div>
  );
}
