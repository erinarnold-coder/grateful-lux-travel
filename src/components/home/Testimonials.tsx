"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "My daughter and I needed a trip that would feel like a celebration. What we got was so much more — a shared memory we still talk about every single week.",
    name: "Patricia W.",
    trip: "Mother-Daughter Italy",
  },
  {
    quote:
      "From the curated art museum visit to the private dinner reservation that would have taken months to secure on my own — I kept thinking 'how did she know this was exactly what I needed?'",
    name: "Jennifer L.",
    trip: "Copenhagen 2025",
  },
  {
    quote:
      "Erin doesn't just plan trips. She engineers moments. Our Copenhagen journey was the most intentional travel experience I've ever had.",
    name: "Susan M.",
    trip: "Copenhagen Group Tour",
  },
];

export default function Testimonials() {
  return (
    <section
      className="section-wrap"
      style={{ background: "var(--color-cream-dark)" }}
    >
      <div className="container">
        <div className="text-center mb-14">
          <p className="eyebrow mb-4">What People Are Saying</p>
          <h2>Travelers who came back changed</h2>
          <div className="divider divider-center" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="card p-8 flex flex-col gap-5"
              style={{ background: "var(--color-white)" }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              {/* Stars */}
              <Image
                src="/images/brand/five-stars.webp"
                alt="Five stars"
                width={100}
                height={20}
                className="h-5 w-auto object-contain"
              />

              {/* Quote */}
              <blockquote
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(1.1rem, 1.8vw, 1.35rem)",
                  fontStyle: "italic",
                  color: "var(--color-navy)",
                  lineHeight: 1.5,
                  flex: 1,
                }}
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Attribution */}
              <div className="pt-4" style={{ borderTop: "1px solid var(--color-border)" }}>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 600,
                    fontSize: "0.85rem",
                    color: "var(--color-navy)",
                    letterSpacing: "0.05em",
                  }}
                >
                  {t.name}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.75rem",
                    color: "var(--color-muted)",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    marginTop: "0.25rem",
                  }}
                >
                  {t.trip}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
