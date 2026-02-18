import { Section } from "@/components/layout/Section";

export const metadata = {
  title: "Contact",
  description:
    "Institutional collaboration, research inquiries, and correspondence.",
};

export default function ContactPage() {
  return (
    <div className="pb-16 lg:pb-24">
      <section className="pt-14 lg:pt-20 border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-6 pb-10 lg:pb-14">
          <p className="text-xs font-medium tracking-[0.18em] text-neutral-500 uppercase">
            Contact
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl leading-tight font-semibold tracking-tight text-neutral-900 lg:text-4xl">
            Institutional correspondence.
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-neutral-700">
            Use this channel for collaboration, research inquiries, and doctrine alignment conversations.
          </p>
        </div>
      </section>

      <Section id="contact" eyebrow="Contact" title="Institutional contact" border="none">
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
      </Section>
    </div>
  );
}
