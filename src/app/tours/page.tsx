import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Grateful Tours — Small-Group Travel",
  description:
    "Copenhagen and Tuscany group experiences for discerning travelers. Small groups. Design-focused.",
};

const faqs = [
  {
    q: "What's included in the cost of a Grateful Tour?",
    a: "Accommodation, all group activities and experiences, most group meals, and Erin's expertise throughout. Flights are typically not included (Erin can help with booking) and some personal meals are on your own.",
  },
  {
    q: "How many people go on a Grateful Tour?",
    a: "Groups are intentionally kept small — usually 8–10 travelers. This allows for access to restaurants and experiences that aren't available to large groups, and creates a genuine travel community.",
  },
  {
    q: "What happens after I sign up?",
    a: "You'll receive a detailed welcome packet with everything you need to know, packing suggestions, and pre-trip reading. Erin hosts a group call before departure so everyone can meet.",
  },
  {
    q: "Are flights included?",
    a: "Flights are not included in the tour price, but Erin is happy to help coordinate flight booking and will provide guidance on arrival cities, timing, and any connection logistics.",
  },
  {
    q: "Is travel insurance required?",
    a: "Yes — comprehensive travel insurance including trip cancellation and medical coverage is required for all Grateful Tours. Erin can recommend providers.",
  },
  {
    q: "Will there be free time?",
    a: "Absolutely. Every itinerary is designed with intentional breathing room — time to wander, nap, explore a neighborhood on your own, or simply sit in a café and watch the world go by.",
  },
];

export default function ToursPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-20" style={{ minHeight: "55vh" }}>
        <div className="absolute inset-0">
          <Image
            src="/images/destinations/copenhagen-01.webp"
            alt="Colorful Nyhavn canal buildings in Copenhagen"
            fill
            className="object-cover"
            priority
            aria-hidden="true"
          />
          <div
            className="absolute inset-0"
            style={{ background: "rgba(46, 51, 87, 0.65)" }}
          />
        </div>
        <div
          className="relative z-10 container flex flex-col justify-end"
          style={{ padding: "clamp(5rem, 10vw, 8rem) var(--section-x) clamp(3rem, 6vw, 5rem)" }}
        >
          <p className="eyebrow-light mb-4">Small-Group Travel</p>
          <h1 style={{ color: "var(--color-white)" }}>Grateful Tours</h1>
          <p
            className="mt-4 max-w-xl"
            style={{ color: "rgba(255,255,255,0.80)", fontFamily: "var(--font-sans)" }}
          >
            Join one of our small-group, design-focused experiences built
            around art, architecture, and food — led by Erin with the warmth
            of traveling with a knowledgeable friend.
          </p>
        </div>
      </section>

      {/* Tours grid */}
      <section
        className="section-wrap"
        style={{ background: "var(--color-cream)" }}
      >
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Copenhagen 2026 */}
            <div className="card flex flex-col">
              <div className="relative" style={{ height: "320px" }}>
                <Image
                  src="/images/destinations/copenhagen-03.webp"
                  alt="Nyhavn canal at golden sunset"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Status badge */}
                <div
                  className="absolute top-4 left-4"
                  style={{
                    background: "var(--color-teal)",
                    color: "white",
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.65rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                    padding: "0.35rem 0.75rem",
                  }}
                >
                  Now Booking
                </div>
              </div>
              <div className="p-8 flex flex-col flex-1 gap-3">
                <p className="eyebrow" style={{ color: "var(--color-teal)" }}>
                  Copenhagen · Denmark
                </p>
                <h3>Copenhagen 2026</h3>
                <p style={{ fontSize: "0.95rem", flex: 1 }}>
                  June 6–11, 2026. Six days in the world&apos;s most livable
                  city — design, food, art, and the kind of magic that only
                  happens in small groups.
                </p>
                <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: "1rem", marginTop: "auto" }}>
                  <Link
                    href="/tours/copenhagen-2026"
                    className="btn btn-primary w-full text-center"
                  >
                    View This Tour
                  </Link>
                </div>
              </div>
            </div>

            {/* Tuscany — Coming soon */}
            <div className="card flex flex-col opacity-80">
              <div className="relative" style={{ height: "320px" }}>
                <Image
                  src="/images/unsplash/unsplash-88t3s4-g9lk.webp"
                  alt="Tuscany villa pool with red flowering trees"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div
                  className="absolute top-4 left-4"
                  style={{
                    background: "var(--color-navy)",
                    color: "white",
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.65rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                    padding: "0.35rem 0.75rem",
                  }}
                >
                  Coming 2027
                </div>
              </div>
              <div className="p-8 flex flex-col flex-1 gap-3">
                <p className="eyebrow" style={{ color: "var(--color-teal)" }}>
                  Val d&apos;Orcia · Italy
                </p>
                <h3>Tuscany Villa Experience</h3>
                <p style={{ fontSize: "0.95rem", flex: 1 }}>
                  Spring 2027. Slow down in the Val d&apos;Orcia — a private
                  villa, wine, and countryside that looks like it was painted.
                </p>
                <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: "1rem", marginTop: "auto" }}>
                  <Link
                    href="/intake-form"
                    className="btn btn-ghost-navy w-full text-center"
                  >
                    Join the Interest List
                  </Link>
                </div>
              </div>
            </div>

            {/* Private Journeys */}
            <div className="card flex flex-col">
              <div className="relative" style={{ height: "320px" }}>
                <Image
                  src="/images/unsplash/unsplash-Uu5aXBI1oLk.webp"
                  alt="Venice canal restaurant, intimate dining"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div
                  className="absolute top-4 left-4"
                  style={{
                    background: "var(--color-teal)",
                    color: "white",
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.65rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                    padding: "0.35rem 0.75rem",
                  }}
                >
                  Always Available
                </div>
              </div>
              <div className="p-8 flex flex-col flex-1 gap-3">
                <p className="eyebrow" style={{ color: "var(--color-teal)" }}>
                  Private · Bespoke
                </p>
                <h3>Private Journeys</h3>
                <p style={{ fontSize: "0.95rem", flex: 1 }}>
                  Fully bespoke travel designed just for you. Honeymoons,
                  milestone anniversaries, mother-daughter adventures.
                </p>
                <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: "1rem", marginTop: "auto" }}>
                  <Link
                    href="/intake-form"
                    className="btn btn-primary w-full text-center"
                  >
                    Start Planning
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        className="section-wrap"
        style={{ background: "var(--color-cream-dark)" }}
      >
        <div className="container-narrow">
          <p className="eyebrow mb-4 text-center">FAQ</p>
          <h2 className="mb-8 text-center">About Grateful Tours</h2>
          <div className="divider divider-center mb-12" />

          <div className="flex flex-col">
            {faqs.map((faq, i) => (
              <details
                key={i}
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
                    className="text-[var(--color-teal)] text-xl flex-shrink-0"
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
    </>
  );
}
