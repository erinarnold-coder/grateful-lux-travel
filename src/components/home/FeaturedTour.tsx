"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function FeaturedTour() {
  return (
    <section
      className="flex flex-col lg:flex-row"
      style={{ background: "var(--color-cream)" }}
    >
      {/* Left — Text */}
      <div
        className="relative flex-1 flex items-center overflow-hidden"
        style={{ background: "var(--color-navy-dark)" }}
      >
        {/* GT watermark */}
        <div
          className="hidden lg:block absolute bottom-[-1rem] right-[-1rem] pointer-events-none select-none"
          aria-hidden="true"
        >
          <Image
            src="/images/logos/logo-small-white.webp"
            alt=""
            width={220}
            height={220}
            className="object-contain"
            style={{ opacity: 0.08 }}
          />
        </div>

        <motion.div
          className="relative z-10 w-full"
          style={{ padding: "clamp(3rem, 6vw, 6rem) var(--section-x)" }}
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow-light mb-4">Now Booking — June 2026</p>
          <h2 style={{ color: "var(--color-white)" }}>
            Copenhagen is waiting for you.
          </h2>
          <div className="divider" style={{ background: "var(--color-teal)" }} />
          <p
            className="mb-2"
            style={{ color: "rgba(255,255,255,0.75)", fontFamily: "var(--font-sans)" }}
          >
            Six days. Small group. A city that rewires how you think about
            beauty, design, and the joy of slowing down. This is the group
            journey Grateful Travel was built for.
          </p>
          <p
            className="mb-8 text-sm italic"
            style={{ color: "var(--color-teal-light)", fontFamily: "var(--font-serif)" }}
          >
            Limited spots by design.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/intake-form" className="btn btn-primary">
              Reserve Your Spot
            </Link>
            <Link href="/tours/copenhagen-2026" className="btn btn-ghost-light">
              Learn More
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Right — Image */}
      <div className="flex-1 relative" style={{ minHeight: "420px" }}>
        <Image
          src="/images/destinations/copenhagen-03.webp"
          alt="Nyhavn canal at golden sunset, Copenhagen"
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>
    </section>
  );
}
