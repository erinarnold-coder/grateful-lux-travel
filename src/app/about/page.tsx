import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Erin Arnold",
  description:
    "Former art professor and textile designer turned luxury travel advisor. Erin brings an artist's eye to every itinerary.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero — Blue texture background with headshot */}
      <section
        className="relative pt-24 overflow-hidden"
        style={{ minHeight: "85vh" }}
      >
        {/* Background texture */}
        <div className="absolute inset-0">
          <Image
            src="/images/lifestyle/hero-bg-blue.webp"
            alt=""
            fill
            className="object-cover"
            priority
            aria-hidden="true"
          />
          {/* Navy overlay for text legibility */}
          <div
            className="absolute inset-0"
            style={{ background: "rgba(46, 51, 87, 0.70)" }}
          />
        </div>

        <div
          className="relative z-10 container grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          style={{ padding: "clamp(5rem, 8vw, 7rem) var(--section-x) clamp(4rem, 6vw, 6rem)" }}
        >
          {/* Text */}
          <div>
            <p className="eyebrow-light mb-6">About Erin</p>
            <h1
              className="mb-6"
              style={{ color: "var(--color-white)" }}
            >
              The advisor who travels like an{" "}
              <em>artist.</em>
            </h1>
            <div
              className="divider mb-6"
              style={{ background: "var(--color-teal)" }}
            />
            <p
              className="mb-4"
              style={{ color: "rgba(255,255,255,0.80)" }}
            >
              I&apos;m Erin Miller Arnold — an artist, textile designer, and
              longtime travel planner who believes the best journeys are the
              ones that change how you see the world.
            </p>
            <p style={{ color: "rgba(255,255,255,0.80)" }}>
              I spent years training students to slow down and see the world
              with intention. That&apos;s exactly how I design every journey.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                href="/intake-form"
                className="btn btn-primary"
              >
                Let&apos;s Plan Together
              </Link>
              <a
                href="https://calendly.com/erin-arnold-fora/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost-light"
              >
                Book a 30-Min Call
              </a>
            </div>
          </div>

          {/* Headshot + Stamp badge */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm">
              {/* Headshot */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src="/images/headshots/fora-headshot-2.webp"
                  alt="Erin Arnold, Grateful Travel advisor"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 80vw, 35vw"
                />
              </div>
              {/* Stamp badge — overlapping bottom-right corner */}
              <div
                className="hidden md:block absolute -bottom-6 -right-6 z-10"
                style={{ transform: "rotate(-8deg)" }}
                aria-hidden="true"
              >
                <Image
                  src="/images/brand/stamp-02.webp"
                  alt=""
                  width={120}
                  height={120}
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Origin Story */}
      <section
        className="section-wrap"
        style={{ background: "var(--color-cream)" }}
      >
        <div className="container-narrow">
          <p className="eyebrow mb-4">The Story</p>
          <h2 className="mb-6">From the studio to the world.</h2>
          <div className="divider" />
          <p className="mb-5">
            My path to becoming a travel advisor started in the classroom. As a
            fine arts professor, I spent years teaching people to see — really
            see — the world around them. Color, texture, light, proportion.
            Travel, I realized, is just seeing applied to a place.
          </p>
          <p className="mb-5">
            When I discovered that I could apply that same curatorial instinct
            to building itineraries — selecting the right hotel, the right
            neighborhood, the right dinner reservation at exactly the right
            moment — I was completely hooked.
          </p>
          <p>
            Now as a vetted Fora Travel advisor, I create journeys for clients
            who want more than a vacation. They want to come back changed.
          </p>
        </div>
      </section>

      {/* Sailboat section */}
      <section
        className="flex flex-col lg:flex-row"
        style={{ background: "var(--color-cream-dark)" }}
      >
        <div className="flex-1 relative" style={{ minHeight: "400px" }}>
          <Image
            src="/images/lifestyle/img-2320.webp"
            alt="The GRATEFUL sailboat on brilliant turquoise Caribbean water"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div
          className="flex-1 flex items-center"
          style={{ padding: "clamp(3rem, 6vw, 6rem) var(--section-x)" }}
        >
          <div className="max-w-lg">
            <p className="eyebrow mb-4">On the Water</p>
            <h2 className="mb-4">What sailing taught me about travel.</h2>
            <div className="divider" />
            <p className="mb-4">
              We named our sailboat <em>GRATEFUL</em> — and it became the name
              of everything that followed. There&apos;s something about being
              on open water, with nothing between you and the horizon, that
              strips away the noise.
            </p>
            <p>
              That feeling — of being fully present, completely awake to
              beauty — is what I try to give every client. It&apos;s not about
              checking boxes. It&apos;s about arriving somewhere and feeling
              genuinely grateful to be there.
            </p>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section
        className="section-wrap"
        style={{ background: "var(--color-navy-dark)" }}
      >
        <div className="container">
          <div className="text-center mb-12">
            <p className="eyebrow-light mb-4">Credentials</p>
            <h2 style={{ color: "var(--color-white)" }}>
              Trusted. Vetted. Connected.
            </h2>
            <div
              className="divider divider-center"
              style={{ background: "var(--color-teal)" }}
            />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { stat: "23+", label: "Countries\nPersonally Traveled" },
              { stat: "Fora", label: "Vetted Travel\nAdvisor" },
              { stat: "VIP", label: "Virtuoso &\nPartner Access" },
              { stat: "Fine Arts", label: "Academic\nBackground" },
            ].map((item) => (
              <div key={item.stat}>
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(2rem, 4vw, 3.5rem)",
                    fontWeight: 300,
                    color: "var(--color-teal-light)",
                    lineHeight: 1.1,
                  }}
                >
                  {item.stat}
                </p>
                <p
                  className="mt-2 whitespace-pre-line"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.7rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.15em",
                    color: "rgba(255,255,255,0.55)",
                  }}
                >
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link href="/intake-form" className="btn btn-primary">
              Start Planning Your Journey
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
