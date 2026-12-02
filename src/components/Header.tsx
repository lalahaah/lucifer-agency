"use client";

import { useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/constants";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="text-2xl font-bold text-black">
          {SITE.name}
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-sm hover:opacity-60 transition">
              {link.label}
            </a>
          ))}
        </div>

        {/* Right side - CTA */}
        <div className="hidden md:flex items-center gap-6">
          <a
            href={SITE.profilePdf}
            download
            className="bg-black text-white px-5 py-3 text-xs font-bold hover:opacity-80 transition"
          >
            COMPANY PROFILE
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-xl"
          aria-label="Toggle menu"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          ☰
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 p-6 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={SITE.profilePdf}
            download
            className="bg-black text-white w-full py-3 text-xs font-bold mt-4 text-center"
          >
            COMPANY PROFILE
          </a>
        </div>
      )}
    </header>
  );
}
