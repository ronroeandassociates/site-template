import { Section } from "@/components/layout/Section";

export const metadata = {
  title: "Contact",
  description:
    "Institutional correspondence with the Foundation Architect Institute.",
};

export default function ContactPage() {
  return (
    <div className="pb-16 lg:pb-24">
      {/* Hero */}
      <section className="pt-16 lg:pt-24 border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-6 pb-12 lg:pb-16">
          <p className="text-xs font-medium tracking-[0.18em] text-neutral-500 uppercase">
            Contact
          </p>

          <h1 className="mt-4 max-w-3xl text-4xl leading-[1.08] font-semibold tracking-tight text-neutral-900 lg:text-5xl">
            Institutional correspondence.
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-neutral-700">
            Use this channel for collaboration proposals, research alignment,
            or doctrine-related inquiries. FAI prioritizes clarity, scope, and
            long-horizon intent.
          </p>
        </div>
      </section>

      {/* Contact */}
      <Section
        eyebrow="Correspondence"
        title="Institutional contact"
        border="none"
      >
        <div className="grid gap-6 text-xs text-neutral-700 sm:grid-cols-3">
          <div className="border border-neutral-200 bg-white px-4 py-4">
            <div className="font-medium text-neutral-900">Email</div>
            <div className="mt-1">
              <a
                href="mailto:contact@foundationarchitect.org"
                className="underline hover:no-underline"
              >
                contact@foundationarchitect.org
              </a>
            </div>
          </div>

          <div className="border border-neutral-200 bg-white px-4 py-4">
            <div className="font-medium text-neutral-900">Primary interest</div>
            <div className="mt-1">
              Governance • Structure • Authority
            </div>
          </div>

          <div className="border border-neutral-200 bg-white px-4 py-4">
            <div className="font-medium text-neutral-900">Response window</div>
            <div className="mt-1">As capacity permits</div>
          </div>
        </div>

        <div className="mt-8 max-w-3xl text-xs leading-relaxed text-neutral-700">
          <p className="font-semibold text-neutral-900">
            Include in your message:
          </p>

          <ul className="list-disc pl-5 mt-2">
            <li>Institutional context</li>
            <li>Current constraints</li>
            <li>Desired time horizon (6 months / 2 years / 10 years)</li>
            <li>What decision or clarity you are seeking</li>
          </ul>
        </div>
      </Section>
    </div>
  );
}
