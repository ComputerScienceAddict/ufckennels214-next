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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] ${
        scrolled
          ? "bg-white shadow-md border-b border-gray-100 py-2 pt-[max(0.5rem,env(safe-area-inset-top))]"
          : "bg-gradient-to-b from-black/40 to-transparent py-4 pt-[max(1rem,env(safe-area-inset-top))] border-b border-white/10"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className={`text-base sm:text-lg font-bold tracking-tight transition-colors rounded px-2 py-2 -mx-2 -my-2 min-h-[44px] min-w-[44px] flex items-center ${
            scrolled
              ? "text-emerald-800 hover:text-emerald-600"
              : "text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)] hover:text-white"
          }`}
        >
          {site.name}
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {site.nav.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-semibold transition-colors rounded px-2 py-1 ${
                scrolled
                  ? "text-gray-700 hover:text-emerald-600 hover:bg-emerald-50"
                  : "text-white/95 hover:text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <a
            href={`tel:${site.phone.replace(/-/g, "")}`}
            className={`inline-flex items-center font-semibold transition-colors rounded-full px-4 py-2 ${
              scrolled
                ? "text-emerald-700 bg-emerald-50 hover:bg-emerald-100"
                : "bg-white/25 text-white hover:bg-white/35 drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)]"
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
        <nav className="flex flex-col gap-1 bg-white px-4 pb-8 pt-4 shadow-xl" aria-label="Main mobile">
          {site.nav.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="min-h-[52px] flex items-center py-3 px-4 text-gray-800 font-semibold hover:bg-emerald-50 hover:text-emerald-700 rounded-xl transition-colors active:bg-emerald-100 text-base"
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <a
            href={`tel:${site.phone.replace(/-/g, "")}`}
            className="mt-4 min-h-[52px] flex items-center justify-center py-4 px-4 text-white font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 transition-colors"
            onClick={() => setOpen(false)}
          >
            {site.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
