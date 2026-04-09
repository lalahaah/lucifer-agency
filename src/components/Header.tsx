"use client";

import { useState } from "react";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold text-black">
          LUCIFER
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#work" className="text-sm hover:opacity-60 transition">
            WORK
          </a>
          <a href="#services" className="text-sm hover:opacity-60 transition">
            SERVICES
          </a>
          <a href="#studio" className="text-sm hover:opacity-60 transition">
            STUDIO
          </a>
          <a href="#blog" className="text-sm hover:opacity-60 transition">
            BLOG
          </a>
          <a href="#shop" className="text-sm hover:opacity-60 transition">
            SHOP
          </a>
          <a href="#pages" className="text-sm hover:opacity-60 transition">
            PAGES
          </a>
        </div>

        {/* Right side - Cart & CTA */}
        <div className="hidden md:flex items-center gap-6">
          <button className="text-sm">🛒 (0)</button>
          <button className="bg-black text-white px-5 py-3 text-xs font-bold hover:opacity-80 transition">
            LET&apos;S TALK
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-xl"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          ☰
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 p-6 flex flex-col gap-4">
          <a href="#work" className="text-sm">WORK</a>
          <a href="#services" className="text-sm">SERVICES</a>
          <a href="#studio" className="text-sm">STUDIO</a>
          <a href="#blog" className="text-sm">BLOG</a>
          <a href="#shop" className="text-sm">SHOP</a>
          <a href="#pages" className="text-sm">PAGES</a>
          <button className="bg-black text-white w-full py-3 text-xs font-bold mt-4">
            LET&apos;S TALK
          </button>
        </div>
      )}
    </header>
  );
}
