import Link from "next/link";
import { Section } from "@/components/layout/Section";

export const metadata = {
  title: "Canon",
  description:
    "Canonical documents and models for governance, structure, and authority engineering.",
};

const canonCards = [
  {
    title: "Field Definition",
    desc: "What Formation Architecture is, what it is not, and the primitives of the field.",
  },
  {
    title: "Institutional Stack",
    desc: "Layered models for constitutional design: boundary clarity, roles, and decision systems.",
  },
  {
    title: "Authority Signal Engineering",
    desc: "Legitimacy, credibility scaffolding, and long-horizon signal integrity.",
  },
];

export default function CanonPage() {
  return (
    <div className="pb-16 lg:pb-24">
      <section className="pt-14 lg:pt-20 border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-6 pb-10 lg:pb-14">
          <p className="text-xs font-medium tracking-[0.18em] text-neutral-500 uppercase">
            Canon
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl leading-tight font-semibold tracking-tight text-neutral-900 lg:text-4xl">
            The public index of institutional doctrine.
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-neutral-700">
            The canon expands in disciplined increments. Each entry is designed to remain legible over time.
          </p>
        </div>
      </section>

      <Section eyebrow="Index" title="Canonical areas" border="none">
        <div className="grid gap-4 sm:grid-cols-3">
          {canonCards.map((c) => (
            <div key={c.title} className="border border-neutral-200 bg-neutral-50 px-5 py-5">
              <div className="text-xs font-semibold text-neutral-900">{c.title}</div>
              <div className="mt-2 text-xs leading-relaxed text-neutral-700">{c.desc}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center border border-neutral-300 px-4 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-50"
          >
            Request access / collaborate
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-neutral-700 hover:text-neutral-900"
          >
            Back to home
          </Link>
        </div>
      </Section>
    </div>
  );
}

