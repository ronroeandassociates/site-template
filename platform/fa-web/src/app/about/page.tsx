import { Section } from "@/components/layout/Section";

export const metadata = {
  title: "About",
  description:
    "Purpose, scope, and boundaries of the Foundation Architect Institute.",
};

export default function AboutPage() {
  return (
    <div className="pb-16 lg:pb-24">
      <section className="pt-14 lg:pt-20 border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-6 pb-10 lg:pb-14">
          <p className="text-xs font-medium tracking-[0.18em] text-neutral-500 uppercase">
            About
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl leading-tight font-semibold tracking-tight text-neutral-900 lg:text-4xl">
            Institutional systems architecture, made explicit.
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-neutral-700">
            FAI develops models, doctrine, and research that help leaders design institutions that remain legible over time.
          </p>
        </div>
      </section>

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
              Roles, topology, systems boundaries, operational coherence.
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

      <Section eyebrow="Boundaries" title="What we do not do" border="dashed">
        <ul className="list-disc pl-5 text-xs leading-relaxed text-neutral-700">
          <li>Short-term hype cycles or trend-driven “thought leadership.”</li>
          <li>Generic productivity content detached from institutional realities.</li>
          <li>Loose frameworks without definitions, boundaries, or verification discipline.</li>
        </ul>
      </Section>
    </div>
  );
}

