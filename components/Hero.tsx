import { site } from "@/lib/site";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://primary.jwwb.nl/public/h/q/s/temp-mzalaflchauwdzaniiur/20250929_135320-high.jpg?enable-io=true&fit=bounds&width=1920&height=1080"
          alt="Landscaping work in Collin County"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-emerald-900/85" />
      </div>

      <div className="relative mx-auto w-full max-w-3xl px-4 py-20 sm:px-6 sm:py-28 text-center pb-[max(5rem,env(safe-area-inset-bottom))]">
        <div className="rounded-xl sm:rounded-2xl border border-white/20 bg-black/35 px-4 py-6 backdrop-blur-md sm:px-12 sm:py-14">
          <span className="inline-block rounded-full border border-emerald-400/60 bg-emerald-500/20 px-3 py-1.5 text-xs sm:text-sm font-medium text-emerald-100 opacity-0 animate-fade-in-up">
            McKinney, TX · Collin County
          </span>
          <h1 className="mt-4 sm:mt-5 text-[1.75rem] leading-tight font-black tracking-tight opacity-0 animate-fade-in-up animation-delay-100 sm:text-5xl md:text-6xl lg:text-7xl [text-shadow:0_2px_24px_rgba(0,0,0,0.7)]">
            <span className="block text-white">
              Landscaping, junk removal
            </span>
            <span className="mt-1 block bg-gradient-to-r from-amber-300 via-amber-200 to-emerald-200 bg-clip-text text-transparent [text-shadow:0_0_40px_rgba(251,191,36,0.3)]">
              & roadside assistance
            </span>
          </h1>
          <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3 opacity-0 animate-fade-in-up animation-delay-200">
            <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-white sm:px-4 sm:py-2 sm:text-sm">
              Fast
            </span>
            <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-white sm:px-4 sm:py-2 sm:text-sm">
              Professional
            </span>
            <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-white sm:px-4 sm:py-2 sm:text-sm">
              Affordable
            </span>
          </div>
        </div>

        <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-8 opacity-0 animate-fade-in-up animation-delay-350 px-2">
          <a
            href="/contact"
            className="min-h-[52px] w-full sm:w-auto sm:min-w-0 inline-flex items-center justify-center text-white text-base sm:text-lg font-semibold underline underline-offset-4 hover:no-underline transition-all duration-300 hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.5)] active:opacity-80 touch-manipulation rounded-lg bg-white/10 sm:bg-transparent py-3 sm:py-0"
          >
            Get a free quote
          </a>
          <span className="text-white/40 animate-fade-in animation-delay-500 hidden sm:inline" aria-hidden>|</span>
          <a
            href={`tel:${site.phone.replace(/-/g, "")}`}
            className="min-h-[52px] w-full sm:w-auto inline-flex items-center justify-center text-white text-base sm:text-lg font-semibold hover:underline transition-all duration-300 hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.5)] active:opacity-80 touch-manipulation rounded-lg bg-white/10 sm:bg-transparent py-3 sm:py-0"
          >
            {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
