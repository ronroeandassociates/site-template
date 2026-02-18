import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 mt-16">
      <div className="max-w-6xl mx-auto px-6 py-10 grid gap-6 sm:grid-cols-3">
        <div>
          <div className="text-xs font-semibold text-neutral-900">Foundation Architect Institute</div>
          <p className="mt-2 text-xs leading-relaxed text-neutral-600">
            Institutional systems architecture: governance, structure, and authority models for long-horizon builders.
          </p>
        </div>

        <div>
          <div className="text-xs font-semibold text-neutral-900">Navigate</div>
          <div className="mt-2 flex flex-col gap-2">
            <Link className="text-xs text-neutral-700 hover:text-neutral-900" href="/canon">Canon</Link>
            <Link className="text-xs text-neutral-700 hover:text-neutral-900" href="/about">About</Link>
            <Link className="text-xs text-neutral-700 hover:text-neutral-900" href="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <div className="text-xs font-semibold text-neutral-900">Correspondence</div>
          <p className="mt-2 text-xs leading-relaxed text-neutral-600">
            For institutional collaboration, research inquiries, or doctrine alignment conversations.
          </p>
          <p className="mt-2 text-xs text-neutral-700">
            Email: <span className="font-semibold">contact@foundationarchitect.org</span>
          </p>
        </div>
      </div>

      <div className="border-t border-neutral-200">
        <div className="max-w-6xl mx-auto px-6 py-4 text-[11px] text-neutral-500 flex items-center justify-between">
          <span>© {new Date().getFullYear()} Foundation Architect Institute</span>
          <span>Built for legibility.</span>
        </div>
      </div>
    </footer>
  );
}