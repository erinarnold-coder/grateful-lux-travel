import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Travel Services",
  description:
    "Bespoke itineraries, VIP hotel perks, and group tours. Grateful Travel is your vetted Fora Travel advisor.",
};

const services = [
  {
    title: "Bespoke Travel",
    description:
      "Custom itineraries built through collaborative consultation. Destination research, hotel selection, booking coordination, and ongoing support — handled completely.",
    icon: "✦",
  },
  {
    title: "VIP Perks & Privileges",
    description:
      "Access to complimentary breakfast, room upgrades, early check-in/late checkout, and resort credits through Virtuoso and brand partnerships not available to the public.",
    icon: "✦",
  },
  {
    title: "Travel Consulting",
    description:
      "Already have a trip in mind? Erin can review your plans, fill in the gaps, and make sure nothing important is missed — from pacing to the right neighborhoods.",
    icon: "✦",
  },
];

const faqs = [
  {
    q: "Why should I use a travel advisor instead of booking online?",
    a: "A booking platform gives you rooms. A travel advisor gives you access — to hotel perks that aren't advertised, to reservations that aren't publicly available, and to someone who answers the phone when something goes wrong at 11pm in a foreign city.",
  },
  {
    q: "Is there a fee to work with you?",
    a: "For most bookings, there is no planning fee — Erin earns a commission from hotels and tour operators, similar to how a real estate agent works. For complex consulting projects, a planning fee may apply and will be discussed upfront.",
  },
  {
    q: "How does the planning process work?",
    a: "It starts with a conversation — either through the intake form or a 30-minute call. Erin learns what you're dreaming about, what matters most, and what your travel style is. From there, she builds an itinerary and refines it until it's exactly right.",
  },
  {
    q: "What kinds of perks can you get me that I can't find online?",
    a: "As a Fora Travel and Virtuoso-affiliated advisor, Erin has access to amenity programs at hundreds of luxury hotels worldwide — complimentary breakfast, room upgrades, resort credits, and early/late check-in. These perks are not available when booking direct.",
  },
  {
    q: "Can you help if something goes wrong during my trip?",
    a: "Yes — direct advisor assistance for flight delays, booking errors, or mid-trip modifications. You have a real person in your corner, not a call center.",
  },
  {
    q: "Do you offer group tours, or only private travel planning?",
    a: "Both. Grateful Tours are small-group curated journeys (like Copenhagen 2026). Private Journeys are fully bespoke — honeymoons, milestone anniversaries, mother-daughter trips, family travel.",
  },
  {
    q: "How far in advance should I plan my trip?",
    a: "For group tours, as early as possible — spots are limited. For private travel, 3–6 months is ideal for international trips, though Erin has worked magic with less notice.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-20" style={{ minHeight: "55vh" }}>
        <div className="absolute inset-0">
          <Image
            src="/images/destinations/france-03.webp"
            alt="Grand European architecture"
            fill
            className="object-cover"
            priority
            aria-hidden="true"
          />
          <div
            className="absolute inset-0"
            style={{ background: "rgba(46, 51, 87, 0.72)" }}
          />
        </div>
        <div
          className="relative z-10 container flex flex-col justify-end"
          style={{ padding: "clamp(5rem, 10vw, 8rem) var(--section-x) clamp(3rem, 6vw, 5rem)" }}
        >
          <p className="eyebrow-light mb-4">What We Offer</p>
          <h1 style={{ color: "var(--color-white)" }}>Services</h1>
        </div>
      </section>

      {/* How We Work intro */}
      <section
        className="section-wrap"
        style={{ background: "var(--color-cream)" }}
      >
        <div className="container-narrow">
          <p className="eyebrow mb-4">How We Work</p>
          <h2 className="mb-6">A trusted friend with extraordinary access.</h2>
          <div className="divider" />
          <p className="mb-4">
            The best travel experiences aren&apos;t found on a booking platform
            — they&apos;re found through relationships, knowledge, and the kind
            of access that only comes from years of doing this work. Erin
            combines a fine arts eye with deep local connections to create
            journeys that feel personal, inspiring, and entirely yours.
          </p>
          <p>
            Think of it this way: wouldn&apos;t you rather have a savvy friend
            who happens to know the best places in the world than a search
            algorithm?
          </p>
        </div>
      </section>

      {/* Service cards */}
      <section
        className="section-wrap"
        style={{ background: "var(--color-cream-dark)" }}
      >
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((s) => (
              <div
                key={s.title}
                className="card p-8 flex flex-col gap-4"
                style={{ background: "var(--color-white)" }}
              >
                <span
                  style={{
                    color: "var(--color-teal)",
                    fontSize: "1.5rem",
                  }}
                  aria-hidden="true"
                >
                  {s.icon}
                </span>
                <h3>{s.title}</h3>
                <p style={{ fontSize: "0.95rem" }}>{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        className="section-wrap"
        style={{ background: "var(--color-cream)" }}
      >
        <div className="container-narrow">
          <p className="eyebrow mb-4 text-center">FAQs</p>
          <h2 className="mb-8 text-center">Common questions</h2>
          <div className="divider divider-center mb-12" />

          <div className="flex flex-col gap-0">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group"
                style={{ borderBottom: "1px solid var(--color-border)" }}
              >
                <summary
                  className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none"
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
                    color: "var(--color-navy)",
                  }}
                >
                  {faq.q}
                  <span
                    className="text-[var(--color-teal)] text-xl flex-shrink-0 transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <div className="pb-5">
                  <p style={{ color: "var(--color-body)", fontSize: "0.95rem" }}>
                    {faq.a}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="section-wrap text-center"
        style={{ background: "var(--color-navy-dark)" }}
      >
        <div className="container-narrow">
          <p className="eyebrow-light mb-4">Ready to Begin?</p>
          <h2 style={{ color: "var(--color-white)" }}>
            Let&apos;s plan something extraordinary.
          </h2>
          <div
            className="divider divider-center"
            style={{ background: "var(--color-teal)" }}
          />
          <Link href="/intake-form" className="btn btn-primary mt-8 inline-block">
            Let&apos;s Begin
          </Link>
        </div>
      </section>
    </>
  );
}
