import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import ServicePillars from "@/components/home/ServicePillars";
import FeaturedTour from "@/components/home/FeaturedTour";
import FounderTeaser from "@/components/home/FounderTeaser";
import Testimonials from "@/components/home/Testimonials";
import NewsletterSection from "@/components/home/NewsletterSection";

export const metadata: Metadata = {
  title: "Grateful Travel — Luxury Travel Advisory",
  description:
    "Erin Arnold designs curated journeys to Copenhagen, Tuscany, and the Caribbean. Bespoke travel, small-group tours, and VIP access.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicePillars />
      <FeaturedTour />
      <FounderTeaser />
      <Testimonials />
      <NewsletterSection />
    </>
  );
}
