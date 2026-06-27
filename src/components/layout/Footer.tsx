import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/tours", label: "Grateful Tours" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/intake-form", label: "Let's Begin" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: "var(--color-navy-dark)" }}>
      <div
        className="container"
        style={{ padding: "var(--section-y) var(--section-x)" }}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand */}
          <div className="flex flex-col gap-5">
            <Image
              src="/images/logos/logo-white.webp"
              alt="Grateful Travel"
              width={160}
              height={48}
              className="h-10 w-auto object-contain"
            />
            <p
              className="text-sm leading-relaxed"
              style={{ color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-sans)" }}
            >
              Curated travel, rooted in meaning.
            </p>
            <a
              href="https://www.instagram.com/grateful_lux_travel/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Grateful Travel on Instagram"
              className="footer-link"
              style={{ fontSize: "0.75rem", letterSpacing: "0.05em" }}
            >
              @grateful_lux_travel
            </a>
          </div>

          {/* Navigation */}
          <div>
            <p className="eyebrow-light mb-6">Navigate</p>
            <nav className="flex flex-col gap-3" aria-label="Footer navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="footer-link"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="eyebrow-light mb-6">Contact</p>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:erin.arnold@fora.travel"
                className="footer-link"
              >
                erin.arnold@fora.travel
              </a>
              <p
                className="text-sm"
                style={{ color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-sans)" }}
              >
                Vetted Advisor · Fora Travel
              </p>
              <Link
                href="/intake-form"
                className="btn btn-primary mt-4 w-fit"
              >
                Let&apos;s Begin
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-16 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
        >
          <p
            className="text-xs"
            style={{ color: "rgba(255,255,255,0.35)", fontFamily: "var(--font-sans)" }}
          >
            © {year} Grateful Travel. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/legal/privacy" className="footer-link" style={{ fontSize: "0.75rem" }}>
              Privacy Policy
            </Link>
            <Link href="/legal/terms" className="footer-link" style={{ fontSize: "0.75rem" }}>
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
