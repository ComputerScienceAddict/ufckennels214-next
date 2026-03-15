import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-semibold text-white">
              {site.name}
            </p>
            <p className="mt-2 text-sm">
              {site.tagline}
            </p>
            <p className="mt-4">
              <a
                href={`tel:${site.phone.replace(/-/g, "")}`}
                className="text-white hover:underline"
              >
                {site.phone}
              </a>
            </p>
          </div>

          <div>
            <p className="font-semibold text-white text-sm">Links</p>
            <ul className="mt-3 space-y-2 text-sm">
              {site.nav.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-semibold text-white text-sm">Contact</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href={`tel:${site.phone.replace(/-/g, "")}`} className="hover:text-white hover:underline">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-white hover:underline">
                  {site.email}
                </a>
              </li>
              <li>{site.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-800 text-sm text-gray-500">
          © {new Date().getFullYear()} {site.name}
        </div>
      </div>
    </footer>
  );
}
