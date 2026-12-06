"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = encodeURIComponent(`FX99 website enquiry from ${name || "visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    );

    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="surface-card space-y-4 p-6">
      <div>
        <label htmlFor="name" className="text-sm font-medium text-mist-200">
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          autoComplete="name"
          className="mt-2 w-full rounded-xl border border-violet-400/20 bg-ink-900 px-4 py-3 text-sm text-white focus-ring"
        />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-medium text-mist-200">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="mt-2 w-full rounded-xl border border-violet-400/20 bg-ink-900 px-4 py-3 text-sm text-white focus-ring"
        />
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium text-mist-200">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-2 w-full rounded-xl border border-violet-400/20 bg-ink-900 px-4 py-3 text-sm text-white focus-ring"
        />
      </div>
      <button type="submit" className="btn-primary w-full sm:w-auto">
        Open email draft
      </button>
      {submitted ? (
        <p className="text-sm text-mist-300">
          Your email client should open with a prefilled message to {siteConfig.email}.
        </p>
      ) : (
        <p className="text-xs text-mist-400">
          This form opens a mailto draft. Update NEXT_PUBLIC_CONTACT_EMAIL before publishing.
        </p>
      )}
    </form>
  );
}
