import { ReactNode } from "react";

type SectionProps = {
  eyebrow?: string;
  title: string;
  children: ReactNode;
};

export function Section({ eyebrow, title, children }: SectionProps) {
  return (
    <section className="border-t border-neutral-200 py-10 lg:py-12">
      <div className="max-w-6xl mx-auto px-6">
        {eyebrow ? (
          <p className="text-xs font-medium tracking-[0.18em] text-neutral-500 uppercase">
            {eyebrow}
          </p>
        ) : null}

        <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <h2 className="text-sm font-semibold tracking-tight text-neutral-900 lg:basis-1/3">
            {title}
          </h2>
          <div className="text-sm leading-relaxed text-neutral-800 lg:basis-2/3">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

