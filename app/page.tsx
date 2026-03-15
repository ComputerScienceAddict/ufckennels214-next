import Link from "next/link";
import Image from "next/image";
import { Hero } from "@/components/Hero";
import { galleryImages, site } from "@/lib/site";

const featuredImages = galleryImages.slice(0, 6);

const pageLinks = [
  { href: "/services", label: "Services", summary: "Lawn care, clean-ups, property solutions" },
  { href: "/about-us", label: "About us", summary: "Our story and what we stand for" },
  { href: "/gallery", label: "Gallery", summary: "Photos of our work" },
  { href: "/contact", label: "Contact", summary: "Get a quote or ask a question" },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="py-12 sm:py-20 bg-white border-t border-gray-200 overflow-hidden">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 opacity-0 animate-fade-in-up animation-delay-100">
            What we do
          </h2>
          <p className="mt-3 text-lg text-gray-600 max-w-2xl opacity-0 animate-fade-in-up animation-delay-200">
            Landscaping and lawn care, junk removal, and roadside assistance in McKinney, Texas and Collin County.
          </p>
          <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {pageLinks.map(({ href, label, summary }, i) => (
              <Link
                key={href}
                href={href}
                className="group block border-l-4 border-emerald-500 bg-gray-50 pl-4 pr-4 py-4 sm:pl-5 sm:py-5 min-h-[88px] rounded-r-lg hover:bg-emerald-50/80 hover:border-emerald-600 transition-all duration-300 opacity-0 animate-fade-in-up hover:scale-[1.02] hover:shadow-md active:scale-[0.99] touch-manipulation"
                style={{ animationDelay: `${300 + i * 120}ms` }}
              >
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-emerald-800 transition-colors">
                  {label}
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  {summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-gray-900 text-center">
            Recent work
          </h2>
          <p className="mt-2 text-gray-600 text-center">
            <Link href="/gallery" className="text-emerald-600 font-medium hover:underline">
              View full gallery
            </Link>
          </p>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-4">
            {featuredImages.map((src, i) => (
              <Link
                key={src}
                href="/gallery"
                className="block relative aspect-[4/3] rounded-lg overflow-hidden bg-gray-200"
              >
                <Image
                  src={src}
                  alt={`Project ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 border-t border-gray-200 bg-gray-100">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 text-center">
          <h2 className="text-xl font-bold text-gray-900">
            Get a free quote
          </h2>
          <p className="mt-2 text-gray-600 text-sm sm:text-base">
            Call, text, or send a message.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-6 w-full max-w-sm sm:max-w-none mx-auto">
            <a
              href="/contact"
              className="min-h-[52px] w-full sm:w-auto inline-flex items-center justify-center font-semibold text-emerald-700 hover:text-emerald-800 underline underline-offset-2 touch-manipulation rounded-lg bg-emerald-50 sm:bg-transparent py-3 border border-emerald-200 sm:border-0"
            >
              Contact us
            </a>
            <a
              href={`tel:${site.phone.replace(/-/g, "")}`}
              className="min-h-[52px] w-full sm:w-auto inline-flex items-center justify-center font-semibold text-gray-900 hover:text-emerald-700 touch-manipulation rounded-lg bg-white sm:bg-transparent py-3 border border-gray-300 sm:border-0"
            >
              {site.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
