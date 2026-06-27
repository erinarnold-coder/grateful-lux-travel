import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Grateful Travel",
  description:
    "Start the conversation with Erin Arnold, Fora Travel vetted advisor.",
};

export default function ContactPage() {
  return (
    <>
      <section
        className="section-wrap"
        style={{ background: "var(--color-cream)", paddingTop: "clamp(6rem, 12vw, 10rem)" }}
      >
        <div className="container-narrow text-center">
          <p className="eyebrow mb-4">Get in Touch</p>
          <h1 className="mb-4">Contact us.</h1>
          <div className="divider divider-center mb-8" />
          <p className="mb-12 max-w-md mx-auto">
            Ready to start planning? Fill out the inquiry form and Erin will
            be in touch within 48 hours — or book a 30-minute call directly.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/intake-form" className="btn btn-primary">
              Start the Inquiry
            </Link>
            <a
              href="https://calendly.com/erin-arnold-fora/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost-navy"
            >
              Book a 30-Min Call
            </a>
          </div>
        </div>
      </section>

      <section
        className="section-wrap"
        style={{ background: "var(--color-cream-dark)" }}
      >
        <div className="container-narrow">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="card p-8" style={{ background: "var(--color-white)" }}>
              <p className="eyebrow mb-3">Email</p>
              <a
                href="mailto:erin.arnold@fora.travel"
                className="hover:text-[var(--color-teal)] transition-colors"
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.1rem",
                  color: "var(--color-navy)",
                }}
              >
                erin.arnold@fora.travel
              </a>
            </div>
            <div className="card p-8" style={{ background: "var(--color-white)" }}>
              <p className="eyebrow mb-3">Instagram</p>
              <a
                href="https://www.instagram.com/grateful_lux_travel/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--color-teal)] transition-colors"
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.1rem",
                  color: "var(--color-navy)",
                }}
              >
                @grateful_lux_travel
              </a>
            </div>
            <div className="card p-8" style={{ background: "var(--color-white)" }}>
              <p className="eyebrow mb-3">Advisor Network</p>
              <p
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.1rem",
                  color: "var(--color-navy)",
                }}
              >
                Vetted Advisor
                <br />
                Fora Travel
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
