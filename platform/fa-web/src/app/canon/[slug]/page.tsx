import Link from "next/link";
import { notFound } from "next/navigation";
import { Section } from "@/components/layout/Section";
import { getPublicCanonEntry, CANON_AREAS, kindLabel } from "@/lib/canon";

export default function CanonEntryPage({ params }: { params: { slug: string } }) {
    const entry = getPublicCanonEntry(params.slug);
  if (!entry) return notFound();

  const areaMeta = CANON_AREAS[entry.area];

  return (
    <div className="pb-16 lg:pb-24">
      {/* Hero */}
      <section className="pt-16 lg:pt-24 border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-6 pb-12 lg:pb-16">
          <p className="text-xs font-medium tracking-[0.18em] text-neutral-500 uppercase">
            Canon entry
          </p>

          <h1 className="mt-4 max-w-4xl text-4xl leading-[1.08] font-semibold tracking-tight text-neutral-900 lg:text-5xl">
            {entry.title}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-neutral-700">
            {entry.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-2 text-[11px] text-neutral-600">
            <span className="border border-neutral-200 bg-white px-2 py-1 font-semibold">
              {areaMeta.label}
            </span>
            <span className="border border-neutral-200 bg-white px-2 py-1 font-semibold">
              {kindLabel(entry.kind)}
            </span>
            <span className="border border-neutral-200 bg-white px-2 py-1 font-semibold">
              {entry.version}
            </span>
            <span className="border border-neutral-200 bg-white px-2 py-1 font-semibold">
              Updated {entry.updated}
            </span>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/canon"
              className="inline-flex items-center justify-center border border-neutral-300 px-4 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-50 transition-all duration-150"
            >
              Back to canon
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-neutral-700 hover:text-neutral-900"
            >
              Request collaboration
            </Link>
          </div>
        </div>
      </section>

      {/* Sections */}
      {entry.sections.map((s) => (
        <Section key={s.heading} eyebrow="Entry" title={s.heading} border="none">
          <div className="grid gap-3">
            {s.body.map((p, idx) => (
              <p key={idx} className="text-sm leading-relaxed text-neutral-700">
                {p}
              </p>
            ))}
          </div>
        </Section>
      ))}

      {/* Footer note */}
      <Section eyebrow="Note" title="Versioning discipline" border="dashed">
        <p className="text-sm leading-relaxed text-neutral-700">
          Canon entries are treated like engineering documentation: bounded definitions, explicit primitives, and
          maintainable versions. Draft entries may change without notice.
        </p>
      </Section>
    </div>
  );
}
