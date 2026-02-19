import { Section } from "@/components/layout/Section";

export default function ResearchPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="pt-16 lg:pt-24 border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-6 pb-12 lg:pb-16">
          <h1 className="text-2xl font-semibold tracking-tight text-neutral-900">
            Research
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-700">
            Research pillars, working models, and ongoing development of the
            Formation Architecture field.
          </p>
        </div>
      </section>

      <Section eyebrow="Focus Areas" title="Research pillars">
        <ul className="max-w-3xl text-sm leading-relaxed text-neutral-800 space-y-2">
          <li>Governance and decision hygiene</li>
          <li>Institutional structure and decay patterns</li>
          <li>Authority systems and signal integrity</li>
        </ul>
      </Section>
    </>
  );
}
