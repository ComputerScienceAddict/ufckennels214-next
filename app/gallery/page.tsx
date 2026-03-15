import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { CTAButton } from "@/components/CTAButton";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "See our landscaping and lawn care work in McKinney, Texas and Collin County. Project photos.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        title="Our work"
        description="Landscaping and lawn care projects across McKinney, Texas and Collin County. Click any image to view full size."
        backLink={{ href: "/", label: "Home" }}
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <GalleryGrid />
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-emerald-800 text-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <p className="text-lg text-emerald-100">
            Want results like these? Get your free quote.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 items-stretch sm:items-center">
            <CTAButton href="/contact" variant="gold" className="w-full sm:w-auto justify-center">
              Contact us
            </CTAButton>
            <CTAButton href="tel:2145480264" variant="outline" className="w-full sm:w-auto justify-center">
              214-548-0264
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
