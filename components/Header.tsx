"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-lg shadow-lg py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className={`text-base sm:text-lg font-semibold tracking-tight text-inherit transition-colors rounded px-2 py-2 -mx-2 -my-2 min-h-[44px] min-w-[44px] flex items-center ${
            scrolled
              ? "text-emerald-800 hover:text-emerald-600"
              : "text-white hover:text-white/90"
          }`}
        >
          {site.name}
        </Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {site.nav.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-medium ${
                scrolled
                  ? "text-gray-600 hover:text-emerald-600"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <a
            href={`tel:${site.phone.replace(/-/g, "")}`}
            className={`text-sm font-medium ${
              scrolled
                ? "text-emerald-700 hover:text-emerald-600"
                : "text-white hover:text-white/90"
            }`}
          >
            {site.phone}
          </a>
        </div>
        <button
          type="button"
          className={`lg:hidden flex flex-col justify-center gap-1.5 min-h-[48px] min-w-[48px] p-3 rounded-lg transition-colors touch-manipulation ${
            scrolled ? "text-emerald-700" : "text-white"
          }`}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`block h-0.5 w-6 bg-current transition-all ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block h-0.5 w-6 bg-current transition-all ${open ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-current transition-all ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>
      <div
        id="mobile-nav"
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav className="flex flex-col gap-1 bg-white/95 backdrop-blur-lg px-4 pb-6 pt-4 shadow-xl" aria-label="Main mobile">
          {site.nav.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="min-h-[48px] flex items-center py-3 px-4 text-gray-700 font-medium hover:bg-emerald-50 hover:text-emerald-600 rounded-lg transition-colors active:bg-emerald-50"
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <a
            href={`tel:${site.phone.replace(/-/g, "")}`}
            className="mt-4 min-h-[48px] flex items-center py-3 px-4 text-emerald-700 font-semibold rounded-lg active:bg-emerald-50"
            onClick={() => setOpen(false)}
          >
            {site.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
