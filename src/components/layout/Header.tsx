"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/tours", label: "Grateful Tours" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on route change (clicking a link)
  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-[var(--color-cream)] shadow-[0_1px_0_var(--color-border)]"
          : "bg-transparent"
      }`}
    >
      <div
        className="container flex items-center justify-between"
        style={{ padding: "1rem var(--section-x)" }}
      >
        {/* Logo */}
        <Link href="/" onClick={closeMenu} aria-label="Grateful Travel — Home">
          <Image
            src="/images/logos/logo-navy.webp"
            alt="Grateful Travel"
            width={160}
            height={48}
            className="h-10 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="eyebrow text-[var(--color-navy)] hover:text-[var(--color-teal)] transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/intake-form" className="btn btn-primary ml-4">
            Let&apos;s Begin
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex flex-col gap-[5px] p-2 min-h-[44px] min-w-[44px] items-center justify-center"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <span
            className={`block w-6 h-0.5 bg-[var(--color-navy)] transition-all duration-300 ${
              menuOpen ? "rotate-45 translate-y-[7px]" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-[var(--color-navy)] transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-[var(--color-navy)] transition-all duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-96 border-t border-[var(--color-border)]" : "max-h-0"
        }`}
        style={{ background: "var(--color-cream)" }}
      >
        <nav
          className="flex flex-col px-6 py-6 gap-6"
          aria-label="Mobile navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="eyebrow text-[var(--color-navy)] hover:text-[var(--color-teal)] transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/intake-form"
            onClick={closeMenu}
            className="btn btn-primary w-full text-center mt-2"
          >
            Let&apos;s Begin
          </Link>
        </nav>
      </div>
    </header>
  );
}
