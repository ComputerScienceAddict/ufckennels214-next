import Link from "next/link";

type PageHeaderProps = {
  title: string;
  description?: string;
  backLink?: { href: string; label: string };
};

export function PageHeader({ title, description, backLink }: PageHeaderProps) {
  return (
    <header className="bg-emerald-800 text-white pt-[calc(4rem+env(safe-area-inset-top))] pb-12 sm:pt-24 sm:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {backLink && (
          <Link
            href={backLink.href}
            className="inline-flex items-center gap-1 min-h-[44px] text-sm text-emerald-200 hover:text-white mb-4 touch-manipulation"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {backLink.label}
          </Link>
        )}
        <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-3 text-emerald-100 max-w-2xl text-sm sm:text-base">
            {description}
          </p>
        )}
      </div>
    </header>
  );
}
