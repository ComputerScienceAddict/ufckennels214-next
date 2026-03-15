import type { Metadata } from "next";
import { site } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Ufckennels214 Landscaping for a free quote. Call, text, or send a message. Serving McKinney, Texas and Collin County.",
};

const faqs = [
  "Can I send you pictures?",
  "What exactly is included?",
  "Do you offer regular service?",
  "When can you start?",
  "How much is it?",
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact us"
        description="Ready for a beautiful lawn? Get in touch for a free quote or to discuss your project. We serve McKinney, Texas and Collin County."
        backLink={{ href: "/", label: "Home" }}
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-lg font-bold text-gray-900 mb-2">
                  Call or text
                </h2>
                <a
                  href={`tel:${site.phone.replace(/-/g, "")}`}
                  className="inline-block min-h-[48px] py-2 text-2xl font-bold text-emerald-600 hover:underline touch-manipulation"
                >
                  {site.phone}
                </a>
              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-900 mb-2">
                  Email
                </h2>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-block min-h-[48px] py-2 text-emerald-600 hover:underline touch-manipulation break-all"
                >
                  {site.email}
                </a>
              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-900 mb-2">
                  Service area
                </h2>
                <p className="text-gray-600">
                  McKinney, Texas and surrounding Collin County.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-amber-50 border border-amber-100">
                <h3 className="font-bold text-gray-900 mb-2">
                  Questions we often answer
                </h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  {faqs.map((q) => (
                    <li key={q}>&quot;{q}&quot;</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="p-4 sm:p-6 md:p-8 rounded-xl border border-gray-200 bg-gray-50">
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  Get your free quote
                </h2>
                <p className="text-gray-600 mb-6">
                  Send your details and we’ll get back to you. For a quick quote, include: desired timeline, service needed, photos of the yard, and property address.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
