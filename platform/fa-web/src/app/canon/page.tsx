import { Section } from "@/components/layout/Section";
export default function CanonPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="pt-16 lg:pt-24 border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-6 pb-12 lg:pb-16">
          <h1 className="text-2xl font-semibold tracking-tight text-neutral-900">
            Canon
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-700">
            Canonical definitions, models, and doctrine published in stable
            increments.
          </p>
        </div>
      </section>

      <Section eyebrow="Overview" title="Canonical development">
        <p className="max-w-3xl text-sm leading-relaxed text-neutral-800">
          The canon represents the structured body of Formation Architecture:
          definitions, frameworks, diagrams, and institutional doctrine refined
          through research and application.
        </p>
      </Section>
    </>
  );
}
