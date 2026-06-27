import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for Grateful Travel.",
};

export default function TermsPage() {
  return (
    <section
      className="section-wrap"
      style={{ background: "var(--color-cream)", paddingTop: "clamp(6rem, 12vw, 10rem)" }}
    >
      <div className="container-narrow">
        <h1 className="mb-4">Terms of Service</h1>
        <div className="divider mb-8" />
        <p className="mb-4" style={{ color: "var(--color-muted)", fontSize: "0.85rem" }}>
          Last updated: June 2026
        </p>
        <p className="mb-4">
          By using the Grateful Travel website and services, you agree to these
          terms. Erin Arnold operates as a Fora Travel-affiliated advisor.
          Booking and payment terms are governed by the relevant tour operator
          or hotel&apos;s policies.
        </p>
        <h2 className="mb-3 mt-8" style={{ fontSize: "1.5rem" }}>Services</h2>
        <p className="mb-4">
          Grateful Travel provides travel advisory services. We act as your
          agent in arranging travel; we are not the provider of flights, hotels,
          or tours.
        </p>
        <h2 className="mb-3 mt-8" style={{ fontSize: "1.5rem" }}>Cancellations</h2>
        <p className="mb-4">
          Cancellation and refund terms vary by supplier. Travel insurance is
          strongly recommended and required for all Grateful Tours.
        </p>
        <h2 className="mb-3 mt-8" style={{ fontSize: "1.5rem" }}>Contact</h2>
        <p>
          Questions? Email{" "}
          <a
            href="mailto:erin.arnold@fora.travel"
            style={{ color: "var(--color-teal)" }}
          >
            erin.arnold@fora.travel
          </a>
          .
        </p>
      </div>
    </section>
  );
}
