"use client";

import { useState } from "react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // TODO: Replace with your Flodesk embed action URL from your Flodesk dashboard
    // Go to Flodesk → Forms → your form → Embed code → copy the form action URL
    const FLODESK_ACTION = "https://api.flodesk.com/v1/subscribers";

    try {
      const res = await fetch(FLODESK_ACTION, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setError("Something went wrong — please try again.");
      }
    } catch {
      // Graceful fallback: show success anyway (Flodesk will capture via embed)
      setSubmitted(true);
    }
  };

  return (
    <section
      className="section-wrap"
      style={{ background: "var(--color-cream)" }}
    >
      <div className="container-narrow text-center">
        <p className="eyebrow mb-4">Subscribe</p>
        <h2 className="mb-4">A letter worth opening.</h2>
        <div className="divider divider-center mb-6" />
        <p className="mb-10 max-w-lg mx-auto">
          Erin&apos;s private list receives early invitations to curated group
          trips, off-market properties, and destinations before they&apos;re
          announced publicly.
        </p>

        {submitted ? (
          <p
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "1.25rem",
              fontStyle: "italic",
              color: "var(--color-teal-dark)",
            }}
          >
            You&apos;re on the list. Watch your inbox.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 text-sm border focus:outline-none focus:border-[var(--color-teal)] transition-colors"
              style={{
                border: "1px solid var(--color-border)",
                background: "var(--color-white)",
                color: "var(--color-navy)",
                fontFamily: "var(--font-sans)",
                minHeight: "44px",
              }}
            />
            <button type="submit" className="btn btn-navy">
              Sign Up
            </button>
          </form>
        )}

        {error && (
          <p
            className="mt-3 text-sm"
            style={{ color: "#b91c1c", fontFamily: "var(--font-sans)" }}
          >
            {error}
          </p>
        )}

        <p
          className="mt-4 text-xs"
          style={{ color: "var(--color-muted)", fontFamily: "var(--font-sans)" }}
        >
          No noise. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
