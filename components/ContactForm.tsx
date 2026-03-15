"use client";

import { useState, FormEvent } from "react";
import { site } from "@/lib/site";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [focused, setFocused] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const subject = encodeURIComponent(`Quote request from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    const mailto = `mailto:${site.email}?subject=${subject}&body=${body}`;
    window.location.href = mailto;
    setStatus("sent");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="relative">
        <label
          htmlFor="name"
          className={`absolute left-4 transition-all duration-300 pointer-events-none ${
            focused === "name" || name
              ? "-top-2.5 text-xs bg-white px-2 text-emerald-600 font-medium"
              : "top-3.5 text-gray-500"
          }`}
        >
          Your name
        </label>
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          onFocus={() => setFocused("name")}
          onBlur={() => setFocused(null)}
          className="w-full min-h-[48px] rounded-xl border-2 border-gray-200 px-4 py-3.5 focus:border-emerald-500 focus:outline-none transition-colors bg-white text-base"
        />
      </div>
      
      <div className="relative">
        <label
          htmlFor="email"
          className={`absolute left-4 transition-all duration-300 pointer-events-none ${
            focused === "email" || email
              ? "-top-2.5 text-xs bg-white px-2 text-emerald-600 font-medium"
              : "top-3.5 text-gray-500"
          }`}
        >
          Email address
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onFocus={() => setFocused("email")}
          onBlur={() => setFocused(null)}
          className="w-full min-h-[48px] rounded-xl border-2 border-gray-200 px-4 py-3.5 focus:border-emerald-500 focus:outline-none transition-colors bg-white text-base"
        />
      </div>
      
      <div className="relative">
        <label
          htmlFor="message"
          className={`absolute left-4 transition-all duration-300 pointer-events-none ${
            focused === "message" || message
              ? "-top-2.5 text-xs bg-white px-2 text-emerald-600 font-medium"
              : "top-3.5 text-gray-500"
          }`}
        >
          Your message
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onFocus={() => setFocused("message")}
          onBlur={() => setFocused(null)}
          className="w-full min-h-[120px] rounded-xl border-2 border-gray-200 px-4 py-3.5 focus:border-emerald-500 focus:outline-none transition-colors bg-white resize-none text-base"
        />
      </div>
      
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full min-h-[52px] py-4 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-lg shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/40 hover:scale-[1.02] transition-all duration-300 disabled:opacity-70 disabled:hover:scale-100 touch-manipulation active:scale-[0.99]"
      >
        {status === "sent" ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Opening email...
          </span>
        ) : status === "sending" ? (
          "Sending..."
        ) : (
          <span className="flex items-center justify-center gap-2">
            Send Message
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </span>
        )}
      </button>
      
      {status === "sent" && (
        <p className="text-sm text-emerald-600 text-center bg-emerald-50 rounded-lg p-3">
          Your email client will open. Send the message to complete your request.
        </p>
      )}
    </form>
  );
}
