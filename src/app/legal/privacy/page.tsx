import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Grateful Travel.",
};

export default function PrivacyPage() {
  return (
    <section
      className="section-wrap"
      style={{ background: "var(--color-cream)", paddingTop: "clamp(6rem, 12vw, 10rem)" }}
    >
      <div className="container-narrow">
        <h1 className="mb-4">Privacy Policy</h1>
        <div className="divider mb-8" />
        <p className="mb-4" style={{ color: "var(--color-muted)", fontSize: "0.85rem" }}>
          Last updated: June 2026
        </p>
        <p className="mb-4">
          Grateful Travel (operated by Erin Arnold) respects your privacy. This
          policy describes what information we collect, how we use it, and your
          rights.
        </p>
        <h2 className="mb-3 mt-8" style={{ fontSize: "1.5rem" }}>What we collect</h2>
        <p className="mb-4">
          We collect information you provide directly — name, email, phone
          number, and trip details — when you submit our inquiry form or
          subscribe to our newsletter.
        </p>
        <h2 className="mb-3 mt-8" style={{ fontSize: "1.5rem" }}>How we use it</h2>
        <p className="mb-4">
          We use your information to respond to inquiries, plan your travel, and
          send our newsletter (only if you opted in). We do not sell your data
          to third parties.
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
