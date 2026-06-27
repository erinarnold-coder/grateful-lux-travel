import type { Metadata } from "next";
import IntakeForm from "@/components/forms/IntakeForm";

export const metadata: Metadata = {
  title: "Let's Begin — Plan Your Journey",
  description:
    "Tell Erin about your dream trip. She'll be in touch within 48 hours.",
};

export default function IntakeFormPage() {
  return (
    <section
      className="section-wrap"
      style={{ background: "var(--color-cream)", paddingTop: "clamp(6rem, 12vw, 10rem)" }}
    >
      <div className="container-narrow">
        <div className="text-center mb-12">
          <p className="eyebrow mb-4">Ready to Begin?</p>
          <h1 className="mb-4">Let&apos;s Begin</h1>
          <div className="divider divider-center mb-6" />
          <p className="max-w-md mx-auto">
            Tell Erin a little about what you&apos;re dreaming of. She&apos;ll
            be in touch within 48 hours.
          </p>
        </div>
        <IntakeForm />
      </div>
    </section>
  );
}
