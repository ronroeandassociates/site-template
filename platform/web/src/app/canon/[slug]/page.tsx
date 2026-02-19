import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CANON_ENTRIES, getCanonEntry, type CanonEntry } from "@/lib/canon";

export const dynamicParams = false;

export function generateStaticParams() {
  return CANON_ENTRIES.map((entry: CanonEntry) => ({ slug: entry.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const entry = getCanonEntry(params.slug);
  if (!entry) return {};
  return {
    title: `${entry.title} — Canon`,
    description: entry.summary || undefined,
  };
}

export default function CanonEntryPage({
  params,
}: {
  params: { slug: string };
}) {
  const entry = getCanonEntry(params.slug);
  if (!entry) return notFound();

  return (
    <main className="mx-auto max-w-3xl px-6 py-14">
      <header className="mb-10">
        <div className="text-xs uppercase tracking-wide text-neutral-500">
          Canon
        </div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          {entry.title}
        </h1>
        {entry.summary ? (
          <p className="mt-3 text-base leading-7 text-neutral-600">
            {entry.summary}
          </p>
        ) : null}
      </header>

      <article className="prose prose-neutral max-w-none">
        {entry.sections?.map((section) => (
          <section key={section.heading} className="mb-8">
            <h2>{section.heading}</h2>
            {section.body?.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </section>
        ))}
      </article>
    </main>
  );
}
