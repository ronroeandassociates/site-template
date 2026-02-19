import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { CANON_AREAS, groupPublicCanonByArea, kindLabel } from "@/lib/canon";

export const metadata = {
  title: "Canon",
  description:
    "Canonical documents and models for governance, structure, and authority engineering.",
};

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center border border-neutral-200 bg-white px-2 py-1 text-[11px] font-semibold text-neutral-700">
      {children}
    </span>
  );
}

export default function CanonPage() {
  const grouped = groupPublicCanonByArea();

  return (
    <div className="pb-16 lg:pb-24">
      {/* Hero */}
      <section className="pt-16 lg:pt-24 border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-6 pb-12 lg:pb-16">
          <p className="text-xs font-medium tracking-[0.18em] text-neutral-500 uppercase">
            Canon
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-[1.08] font-semibold tracking-tight text-neutral-900 lg:text-5xl">
            The public index of institutional doctrine.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-700">
            Definitions first, then models, then implementable reference architectures. Each entry is versioned,
            bounded, and designed to remain legible over time.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border border-neutral-300 px-4 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-50 transition-all duration-150"
            >
              Request collaboration
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-neutral-700 hover:text-neutral-900"
            >
              Institutional scope
            </Link>
          </div>

          <p className="mt-6 text-[11px] leading-relaxed text-neutral-500 max-w-3xl">
            Public surface: only published entries appear here. Draft/private entries are retained internally.
          </p>
        </div>
      </section>

      {/* Areas */}
      <Section eyebrow="Index" title="Canonical areas" border="none">
        <div className="grid gap-4 sm:grid-cols-3">
          {Object.entries(CANON_AREAS).map(([key, a]) => (
            <div key={key} className="border border-neutral-200 bg-white px-5 py-5">
              <div className="text-xs font-semibold text-neutral-900">{a.label}</div>
              <div className="mt-2 text-xs leading-relaxed text-neutral-700">{a.desc}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Entries by area */}
      {Object.entries(grouped).map(([areaKey, entries]) => {
        const area = areaKey as keyof typeof CANON_AREAS;
        const meta = CANON_AREAS[area];

        return (
          <Section key={area} eyebrow="Published" title={meta.label} border="dashed">
            <div className="grid gap-3">
              {entries.length === 0 ? (
                <div className="border border-neutral-200 bg-white px-5 py-4 text-xs text-neutral-600">
                  No public entries published yet.
                </div>
              ) : (
                entries.map((e) => (
                  <Link
                    key={e.slug}
                    href={`/canon/${e.slug}`}
                    className="border border-neutral-200 bg-white px-5 py-4 hover:bg-neutral-50 transition-colors duration-150"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="text-xs font-semibold text-neutral-900">{e.title}</div>
                        <div className="mt-1 text-xs leading-relaxed text-neutral-700">{e.summary}</div>
                        <div className="mt-2 text-[11px] text-neutral-500">
                          Updated {e.updated} · {e.version}
                        </div>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <Pill>{kindLabel(e.kind)}</Pill>
                      </div>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </Section>
        );
      })}

      {/* Method */}
      <Section eyebrow="Method" title="How the canon expands" border="solid">
        <ul className="list-disc pl-5 text-xs leading-relaxed text-neutral-700">
          <li>
            <span className="font-semibold text-neutral-900">Definitions:</span> terms, primitives, boundary conditions.
          </li>
          <li>
            <span className="font-semibold text-neutral-900">Models:</span> layers, invariants, diagrams.
          </li>
          <li>
            <span className="font-semibold text-neutral-900">Architectures:</span> implementable reference designs.
          </li>
          <li>
            <span className="font-semibold text-neutral-900">Verification:</span> clarity, internal consistency, auditability.
          </li>
        </ul>
      </Section>
    </div>
  );
}
