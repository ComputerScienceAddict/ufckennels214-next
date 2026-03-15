import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CTAButton } from "@/components/CTAButton";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Our story: Ufckennels214 Landscaping brings professionalism and reliability to Collin County. Learn what makes us different.",
};

export default function AboutUsPage() {
  return (
    <>
      <PageHeader
        title="Our story: building beyond the basics"
        description={`At ${site.name}, we're building a professional, multi-service operation in Collin County focused on results and reliability.`}
        backLink={{ href: "/", label: "Home" }}
      />

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Our foundation
              </h2>
              <p className="text-gray-600 mb-4">
                Ufckennels214 Landscaping began with a clear vision: to fill a critical gap in the Collin County area. We saw inconsistent service, unreliable contractors, and average results—and decided to bring higher standards to the industry.
              </p>
              <p className="text-gray-600 mb-4">
                From day one we’ve been built for growth. Our goal goes beyond lawn care: we’re building a multi-service operation that excels in landscaping, junk removal, and roadside assistance.
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 font-medium text-emerald-600 hover:underline"
              >
                See our services
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <Image
                src="https://primary.jwwb.nl/public/h/q/s/temp-mzalaflchauwdzaniiur/20250929_140339-high.jpg?enable-io=true&fit=bounds&width=800&height=600"
                alt="Our landscaping work"
                width={600}
                height={450}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            What makes us stand out
          </h2>
          <p className="text-gray-600 mb-6 max-w-3xl">
            We run this as a real company—on time, clear communication, and every property left sharp and finished. We also offer junk removal and roadside assistance so you have one trusted source for multiple needs. We’re not just cutting grass; we’re solving property problems and building lasting relationships in McKinney, Texas.
          </p>
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Your peace of mind, our promise
          </h2>
          <p className="text-gray-600 max-w-3xl">
            When you choose us, we want you to feel relieved—no more yard worries. Confident that you’ve picked a company that shows up and gets it done. And secure that you’ve found your go-to lawn and property partner in Collin County.
          </p>
          <div className="mt-10">
            <CTAButton href="/contact" variant="primary">
              Get a free quote
            </CTAButton>
          </div>
        </div>
      </section>

      <section className="py-16 bg-emerald-800 text-white">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <blockquote className="text-lg md:text-xl italic text-emerald-100">
            “Ufckennels214 Landscaping transformed my property and my peace of mind. Their professionalism and consistency are unmatched. Highly recommend to anyone in Collin County!”
          </blockquote>
          <p className="mt-4 font-semibold text-amber-300">
            — A satisfied McKinney client
          </p>
        </div>
      </section>
    </>
  );
}
