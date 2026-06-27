"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function FounderTeaser() {
  return (
    <section
      className="section-wrap"
      style={{ background: "var(--color-cream)" }}
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="eyebrow mb-4">About Erin</p>
            <h2>
              Travel is my
              <br />
              <em>art form.</em>
            </h2>
            <div className="divider" />
            <p className="mb-4">
              I&apos;m Erin Miller Arnold — an artist, textile designer, and
              longtime travel planner who believes the best journeys are the
              ones that change how you see the world.
            </p>
            <p className="mb-8">
              As a vetted Fora Travel advisor, I combine a fine arts eye with
              deep local connections to create experiences you simply
              can&apos;t find on a booking platform.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/about" className="btn btn-ghost-navy">
                More About Me
              </Link>
              <Link
                href="/intake-form"
                className="btn"
                style={{ color: "var(--color-teal)", fontFamily: "var(--font-sans)", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", padding: "0.85rem 0", minHeight: "44px" }}
              >
                Let&apos;s Start Planning →
              </Link>
            </div>
          </motion.div>

          {/* Headshot */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto overflow-hidden">
              <Image
                src="/images/headshots/fora-headshot-1.webp"
                alt="Erin Arnold, Grateful Travel advisor"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 90vw, 40vw"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
