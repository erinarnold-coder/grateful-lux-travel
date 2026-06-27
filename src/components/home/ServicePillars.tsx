"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const pillars = [
  {
    number: "01",
    title: "Bespoke Travel",
    body: "Every itinerary is built from scratch — no templates, no package tours. Just an honest conversation about what moves you.",
    image: "/images/unsplash/unsplash-TAgGZWz6Qg8.webp",
    alt: "Luxury resort pool at warm sunset",
  },
  {
    number: "02",
    title: "VIP Perks & Privileges",
    body: "The Copenhagen restaurant that doesn't take reservations. The villa that doesn't show on Booking.com. Erin's access is the difference.",
    image: "/images/destinations/france-03.webp",
    alt: "Grand European architecture at dusk",
  },
  {
    number: "03",
    title: "Travel Consulting",
    body: "Like a great painting, every journey has rhythm and intention. Each day builds on the last so nothing is ever wasted.",
    image: "/images/destinations/france-01.webp",
    alt: "French riverside with cathedral",
  },
];

export default function ServicePillars() {
  return (
    <section
      className="section-wrap"
      style={{ background: "var(--color-cream-dark)" }}
    >
      <div className="container">
        <div className="text-center mb-14">
          <p className="eyebrow mb-4">How We Work</p>
          <h2>The Grateful Travel difference</h2>
          <div className="divider divider-center" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.number}
              className="card flex flex-col"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              {/* Image */}
              <div className="relative aspect-square w-full overflow-hidden">
                <Image
                  src={pillar.image}
                  alt={pillar.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col gap-3 flex-1">
                <span
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "3.5rem",
                    fontWeight: 300,
                    color: "var(--color-border)",
                    lineHeight: 1,
                  }}
                >
                  {pillar.number}
                </span>
                <h3 style={{ color: "var(--color-navy)" }}>{pillar.title}</h3>
                <p style={{ fontSize: "0.95rem", color: "var(--color-body)" }}>
                  {pillar.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
