"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 w-full bg-dark-bg/95 backdrop-blur-md z-50 border-b border-accent-gold/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="#" className="font-serif text-xl font-bold text-accent-gold">
          Magpie Embroidery
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 items-center">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-dark-secondary hover:text-accent-gold transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1.5 cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div
            className={`h-0.5 w-6 bg-accent-gold transition-all ${
              isOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <div
            className={`h-0.5 w-6 bg-accent-gold transition-all ${
              isOpen ? "opacity-0" : ""
            }`}
          />
          <div
            className={`h-0.5 w-6 bg-accent-gold transition-all ${
              isOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav className="md:hidden px-6 py-4 border-t border-accent-gold/10 bg-dark-bg/98">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="block py-2 text-sm font-medium text-dark-secondary hover:text-accent-gold transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
