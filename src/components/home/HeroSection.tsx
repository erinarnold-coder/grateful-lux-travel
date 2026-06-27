"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative flex items-center justify-center" style={{ minHeight: "100vh" }}>
      {/* Full-bleed background image */}
      <Image
        src="/images/destinations/copenhagen-03.webp"
        alt="Copenhagen waterfront"
        fill
        className="object-cover object-center"
        priority
        sizes="100vw"
      />

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "rgba(30, 35, 60, 0.58)" }}
      />

      {/* Centered text content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <p className="eyebrow-light mb-6">Luxury Travel Advisory</p>

          <h1
            className="mb-6"
            style={{ color: "var(--color-white)", fontStyle: "italic" }}
          >
            Curated travel, rooted in meaning.
          </h1>

          <p
            className="mb-10 mx-auto"
            style={{
              color: "rgba(255,255,255,0.82)",
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(1rem, 1.5vw, 1.125rem)",
              lineHeight: 1.75,
              maxWidth: "34rem",
            }}
          >
            Grateful Travel designs immersive journeys inspired by art, design,
            and culture. Work with us one-on-one to plan your next extraordinary
            trip or join our small-group tours.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/intake-form" className="btn btn-primary">
              Let&apos;s Begin
            </Link>
            <Link href="/tours" className="btn btn-ghost-light">
              View Tours
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
