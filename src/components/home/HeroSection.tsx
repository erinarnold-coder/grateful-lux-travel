"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col lg:flex-row">
      {/* Left — Text panel */}
      <div
        className="relative flex-1 flex items-center overflow-hidden"
        style={{ background: "var(--color-navy-dark)", minHeight: "60vh" }}
      >
        {/* GT watermark — decorative, hidden on mobile */}
        <div
          className="hidden lg:block absolute bottom-[-2rem] right-[-2rem] pointer-events-none select-none"
          aria-hidden="true"
        >
          <Image
            src="/images/logos/logo-small-white.webp"
            alt=""
            width={280}
            height={280}
            className="object-contain"
            style={{ opacity: 0.08 }}
          />
        </div>

        <div
          className="relative z-10 w-full"
          style={{ padding: "clamp(5rem, 10vw, 8rem) var(--section-x) clamp(4rem, 8vw, 6rem)" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="eyebrow-light mb-6">Luxury Travel Advisory</p>
            <h1
              className="mb-6"
              style={{ color: "var(--color-white)", fontStyle: "italic" }}
            >
              Curated travel,
              <br />
              rooted in meaning.
            </h1>
            <p
              className="mb-10 max-w-md"
              style={{
                color: "rgba(255,255,255,0.75)",
                fontFamily: "var(--font-sans)",
                fontSize: "clamp(1rem, 1.5vw, 1.125rem)",
                lineHeight: 1.75,
              }}
            >
              Erin Arnold designs journeys to Copenhagen, Tuscany, and the
              Caribbean — for travelers who want to feel something.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/intake-form" className="btn btn-primary">
                Let&apos;s Begin
              </Link>
              <Link href="/tours" className="btn btn-ghost-light">
                View Tours
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right — Image panel */}
      <div className="flex-1 relative" style={{ minHeight: "50vh" }}>
        <Image
          src="/images/destinations/copenhagen-03.webp"
          alt="Nyhavn canal at golden sunset, Copenhagen"
          fill
          className="object-cover"
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>
    </section>
  );
}
