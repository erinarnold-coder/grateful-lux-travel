import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Copenhagen Group Tour 2026",
  description:
    "Six days in Copenhagen with a small curated group. Now booking for June 2026. Led by Grateful Travel advisor Erin Arnold.",
};

const itinerary = [
  {
    day: "Day 1",
    title: "Arrival & First Impressions",
    description:
      "Arrive in Copenhagen. Hotel check-in, orientation walk through the city center, and a welcome dinner together. First taste of why this city is unlike anywhere else.",
  },
  {
    day: "Day 2",
    title: "Design & Architecture",
    description:
      "Morning visit to the Danish Architecture Center. Afternoon exploring Frederiksberg and the lesser-known design studios Erin has curated. Evening free for personal exploration.",
  },
  {
    day: "Day 3",
    title: "Nyhavn & the Harbor",
    description:
      "Morning canal boat tour. Afternoon in the Nyhavn district, with a private reservation at a restaurant not available to the general public. Sunset drinks on the waterfront.",
  },
  {
    day: "Day 4",
    title: "Museums & Markets",
    description:
      "Guided visit to the National Museum or SMK (National Gallery). Afternoon at Torvehallerne food market. Time to shop, explore, and get lost — intentionally.",
  },
  {
    day: "Day 5",
    title: "Day Trip",
    description:
      "Optional day trip to Louisiana Museum of Modern Art or Kronborg Castle (Hamlet's castle) — one of the most remarkable cultural sites in Scandinavia.",
  },
  {
    day: "Day 6",
    title: "Final Morning & Farewell",
    description:
      "Morning at leisure for last-minute wandering, shopping, and café-sitting. Farewell brunch together before departures.",
  },
];

export default function CopenhagenTourPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-20" style={{ minHeight: "65vh" }}>
        <div className="absolute inset-0">
          <Image
            src="/images/destinations/copenhagen-03.webp"
            alt="Nyhavn canal at golden sunset, Copenhagen"
            fill
            className="object-cover object-center"
            priority
          />
          <div
            className="absolute inset-0"
            style={{ background: "rgba(46, 51, 87, 0.55)" }}
          />
        </div>
        <div
          className="relative z-10 container flex flex-col justify-end"
          style={{ padding: "clamp(5rem, 10vw, 8rem) var(--section-x) clamp(3rem, 6vw, 5rem)" }}
        >
          <p className="eyebrow-light mb-4">Grateful Tours · Now Booking</p>
          <h1 style={{ color: "var(--color-white)" }}>
            Copenhagen, June 2026
          </h1>
          <p
            className="mt-4 max-w-xl"
            style={{ color: "rgba(255,255,255,0.85)", fontFamily: "var(--font-sans)" }}
          >
            Six days. Small group. A city that rewires how you think about
            beauty, design, and the joy of slowing down.
          </p>
        </div>
      </section>

      {/* At a glance */}
      <section
        className="py-8"
        style={{ background: "var(--color-navy)", borderBottom: "1px solid rgba(255,255,255,0.1)" }}
      >
        <div
          className="container grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
          style={{ padding: "0 var(--section-x)" }}
        >
          {[
            { label: "Dates", value: "June 6–11, 2026" },
            { label: "Duration", value: "6 Days" },
            { label: "Group Size", value: "Max 10" },
            { label: "Price", value: "Contact for Details" },
          ].map((item) => (
            <div key={item.label} className="py-2">
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.65rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.2em",
                  color: "var(--color-teal-light)",
                  marginBottom: "0.35rem",
                }}
              >
                {item.label}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(1rem, 2vw, 1.35rem)",
                  color: "var(--color-white)",
                }}
              >
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Description */}
      <section
        className="section-wrap"
        style={{ background: "var(--color-cream)" }}
      >
        <div className="container-narrow">
          <p className="eyebrow mb-4">The Experience</p>
          <h2 className="mb-6">Why Copenhagen?</h2>
          <div className="divider" />
          <p className="mb-4">
            Copenhagen is one of those rare cities that manages to be both
            world-class and completely human-scale. The architecture is
            extraordinary. The food is some of the best on earth. And the
            Danes have figured out something the rest of the world is still
            working on: how to live beautifully.
          </p>
          <p className="mb-4">
            This tour is designed around that sensibility. We&apos;ll visit
            museums that don&apos;t make the guidebooks. We&apos;ll eat at a
            restaurant you can&apos;t book yourself. We&apos;ll spend a
            morning wandering a neighborhood that tourists don&apos;t know
            about yet.
          </p>
          <p>
            And we&apos;ll do it all with a small group of like-minded
            travelers who chose this trip because they wanted something more
            than a vacation.
          </p>
        </div>
      </section>

      {/* Photo gallery */}
      <section
        className="section-wrap"
        style={{ background: "var(--color-cream-dark)", paddingTop: "0" }}
      >
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { src: "/images/destinations/copenhagen-01.webp", alt: "Colorful Nyhavn canal buildings" },
              { src: "/images/destinations/copenhagen-03.webp", alt: "Nyhavn at golden sunset" },
              { src: "/images/destinations/copenhagen-tour.webp", alt: "Copenhagen tour experience" },
              { src: "/images/destinations/france-03.webp", alt: "Grand European architecture" },
            ].map((img) => (
              <div key={img.src} className="relative aspect-square overflow-hidden">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Itinerary */}
      <section
        className="section-wrap"
        style={{ background: "var(--color-cream)" }}
      >
        <div className="container-narrow">
          <p className="eyebrow mb-4">Day by Day</p>
          <h2 className="mb-8">The Itinerary</h2>
          <div className="divider mb-12" />

          <div className="flex flex-col gap-0">
            {itinerary.map((day, i) => (
              <details
                key={i}
                style={{ borderBottom: "1px solid var(--color-border)" }}
                open={i === 0}
              >
                <summary
                  className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none"
                >
                  <div>
                    <span
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: "0.65rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.2em",
                        color: "var(--color-teal)",
                        display: "block",
                        marginBottom: "0.25rem",
                      }}
                    >
                      {day.day}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
                        color: "var(--color-navy)",
                      }}
                    >
                      {day.title}
                    </span>
                  </div>
                  <span
                    className="text-[var(--color-teal)] text-xl flex-shrink-0"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <div className="pb-5">
                  <p style={{ color: "var(--color-body)", fontSize: "0.95rem" }}>
                    {day.description}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Included / Not included */}
      <section
        className="section-wrap"
        style={{ background: "var(--color-cream-dark)" }}
      >
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <p className="eyebrow mb-4">What&apos;s Included</p>
              <ul
                className="flex flex-col gap-3"
                style={{ fontFamily: "var(--font-sans)", fontSize: "0.95rem" }}
              >
                {[
                  "6 nights luxury accommodation",
                  "All group activities and experiences",
                  "Welcome dinner and farewell brunch",
                  "Selected group meals (noted in itinerary)",
                  "Private restaurant reservations",
                  "All group transportation within Copenhagen",
                  "Erin's expertise and accompaniment throughout",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span style={{ color: "var(--color-teal)" }}>✓</span>
                    <span style={{ color: "var(--color-body)" }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-4">Not Included</p>
              <ul
                className="flex flex-col gap-3"
                style={{ fontFamily: "var(--font-sans)", fontSize: "0.95rem" }}
              >
                {[
                  "International flights (Erin can assist with booking)",
                  "Travel insurance (required)",
                  "Personal meals not listed in itinerary",
                  "Personal shopping",
                  "Gratuities",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span style={{ color: "var(--color-muted)" }}>—</span>
                    <span style={{ color: "var(--color-body)" }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="section-wrap text-center"
        style={{ background: "var(--color-navy-dark)" }}
      >
        <div className="container-narrow">
          <p className="eyebrow-light mb-4">Limited to 10 travelers by design</p>
          <h2 style={{ color: "var(--color-white)" }}>
            Ready to reserve your spot?
          </h2>
          <div
            className="divider divider-center"
            style={{ background: "var(--color-teal)" }}
          />
          <p
            className="mb-8 mx-auto max-w-md"
            style={{ color: "rgba(255,255,255,0.75)", fontFamily: "var(--font-sans)" }}
          >
            Fill in the inquiry form or book a 30-minute call with Erin to
            ask questions and confirm your place.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/intake-form" className="btn btn-primary">
              Reserve Your Spot
            </Link>
            <a
              href="https://calendly.com/erin-arnold-fora/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost-light"
            >
              Book a Call
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
