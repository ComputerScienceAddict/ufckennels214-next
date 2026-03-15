import type { Metadata } from "next";
import Image from "next/image";
import { ServiceCard } from "@/components/ServiceCard";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Lawn care and landscaping services in McKinney, Texas: routine mowing, yard clean-ups, property solutions. Professional and reliable.",
};

const services = [
  {
    title: "Routine Lawn Care",
    description:
      "Enjoy a consistently beautiful lawn with our regular mowing, precise edging along all hard surfaces, meticulous weed eating around obstacles, and thorough blowing off of all driveways, patios, and walkways.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
  {
    title: "Yard Clean-Ups & Enhancements",
    description:
      "Revitalize your outdoor space with our comprehensive yard clean-ups, leaf and brush removal, mulch installation, shrub trimming, flower bed clean-outs, and basic planting services.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  },
  {
    title: "Property Solutions",
    description:
      "Whether it's a one-time cut for an overgrown yard, preparing a property for sale or rent, or establishing a full property maintenance plan, we provide tailored solutions for every need.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Your perfect lawn, our expert touch"
        description={`Welcome to ${site.name}, your trusted partner for lawn care and landscaping in McKinney, Texas.`}
        backLink={{ href: "/", label: "Home" }}
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Our lawn care services
          </h2>
          <p className="text-gray-600 max-w-3xl mb-10">
            From routine maintenance to complete property transformations, we offer a wide range of services to keep your property looking its best.
          </p>
          <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
            {services.map((s) => (
              <ServiceCard
                key={s.title}
                title={s.title}
                description={s.description}
                icon={s.icon}
              />
            ))}
          </div>
          <div className="mt-10">
            <a href="/contact" className="inline-flex items-center min-h-[48px] font-semibold text-emerald-700 hover:underline touch-manipulation">
              Get a free quote
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                The {site.name} difference
              </h2>
              <p className="text-gray-600 mb-4">
                We deliver a clean, sharp finish every time. One company for landscaping, junk removal, and roadside assistance. We use professional equipment and focus on long-term client relationships.
              </p>
              <p className="text-gray-600 mb-4">
                Whether you’re a busy homeowner, a business with neglected grounds, or preparing a property for sale or rent—we give you one-call convenience.
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>On time, every time</li>
                <li>Clean, professional finish</li>
                <li>Fast response and clear communication</li>
                <li>Fair pricing for quality work</li>
              </ul>
            </div>
            <div className="relative">
              <div className="rounded-xl overflow-hidden shadow-lg">
                <Image
                  src="https://primary.jwwb.nl/public/h/q/s/temp-mzalaflchauwdzaniiur/20250927_123915-high.jpg?enable-io=true&fit=bounds&width=800&height=600"
                  alt="Our landscaping work"
                  width={600}
                  height={450}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-emerald-800 text-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <p className="text-lg text-emerald-100">
            Call or text for a free quote.
          </p>
          <a
            href={`tel:${site.phone.replace(/-/g, "")}`}
            className="mt-4 inline-flex items-center justify-center min-h-[52px] w-full sm:w-auto py-3 px-6 rounded-xl bg-white/15 hover:bg-white/25 text-2xl font-bold transition-colors touch-manipulation"
          >
            {site.phone}
          </a>
        </div>
      </section>
    </>
  );
}
