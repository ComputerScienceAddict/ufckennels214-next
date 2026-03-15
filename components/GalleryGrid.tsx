"use client";

import Image from "next/image";
import { useState } from "react";

const BASE = "https://primary.jwwb.nl/public/h/q/s/temp-mzalaflchauwdzaniiur";
const images = [
  `${BASE}/20250814_185718-high.jpg?enable-io=true&fit=bounds&width=800&height=600`,
  `${BASE}/20250819_124532-high.jpg?enable-io=true&fit=bounds&width=800&height=600`,
  `${BASE}/20250822_172524-high.jpg?enable-io=true&fit=bounds&width=800&height=600`,
  `${BASE}/20250823_190905-high.jpg?enable-io=true&fit=bounds&width=800&height=600`,
  `${BASE}/20250823_191001-high.jpg?enable-io=true&fit=bounds&width=800&height=600`,
  `${BASE}/20250825_175957-high.jpg?enable-io=true&fit=bounds&width=800&height=600`,
  `${BASE}/20250827_172556-high.jpg?enable-io=true&fit=bounds&width=800&height=600`,
  `${BASE}/20250901_150918-high.jpg?enable-io=true&fit=bounds&width=800&height=600`,
  `${BASE}/20250925_140718-high.jpg?enable-io=true&fit=bounds&width=800&height=600`,
  `${BASE}/20250926_144553-high.jpg?enable-io=true&fit=bounds&width=800&height=600`,
  `${BASE}/20250927_123915-high.jpg?enable-io=true&fit=bounds&width=800&height=600`,
  `${BASE}/20250929_135320-high.jpg?enable-io=true&fit=bounds&width=800&height=600`,
  `${BASE}/20250929_135330-high.jpg?enable-io=true&fit=bounds&width=800&height=600`,
  `${BASE}/20250929_140339-high.jpg?enable-io=true&fit=bounds&width=800&height=600`,
  `${BASE}/20250929_140358-high.jpg?enable-io=true&fit=bounds&width=800&height=600`,
  `${BASE}/20250929_161601-high.jpg?enable-io=true&fit=bounds&width=800&height=600`,
  `${BASE}/20250929_161614-high.jpg?enable-io=true&fit=bounds&width=800&height=600`,
  `${BASE}/20251013_164124-high.jpg?enable-io=true&fit=bounds&width=800&height=600`,
  `${BASE}/20251028_133742-high.jpg?enable-io=true&fit=bounds&width=800&height=600`,
  `${BASE}/20260218_175855-high.jpg?enable-io=true&fit=bounds&width=800&height=600`,
];

export function GalleryGrid() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100 focus:outline-none focus:ring-4 focus:ring-emerald-500/50 shadow-lg hover:shadow-2xl transition-all duration-500"
            onClick={() => setLightboxIndex(i)}
          >
            <Image
              src={src}
              alt={`Project photo ${i + 1}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-all duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
              <span className="text-white font-semibold">Project {i + 1}</span>
              <span className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </span>
            </div>
          </button>
        ))}
      </div>
      
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            className="absolute right-6 top-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label="Close"
            onClick={() => setLightboxIndex(null)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          <button
            type="button"
            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex - 1 + images.length) % images.length);
            }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button
            type="button"
            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % images.length);
            }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          
          <div
            className="relative max-h-[85vh] max-w-[90vw]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[lightboxIndex]}
              alt={`Project photo ${lightboxIndex + 1}`}
              width={1200}
              height={900}
              className="max-h-[85vh] w-auto object-contain rounded-lg"
            />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-black/50 backdrop-blur text-white text-sm">
              {lightboxIndex + 1} / {images.length}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
