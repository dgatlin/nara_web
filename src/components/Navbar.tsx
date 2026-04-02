"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import NaraLogo from "./NaraLogo";

const navLinks = [
  { label: "Explore", href: "#explore" },
  { label: "Our Community", href: "#community" },
  { label: "How it Works", href: "#how-it-works" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="border-b border-gray-100 bg-white">
      <div className="px-6 py-4 flex items-center justify-between">
        <NaraLogo className="scale-90 origin-left" />

        <nav className="hidden md:flex items-center gap-5">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[9px] font-semibold text-gray-800 transition-colors hover:text-purple-600"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#login"
            className="rounded-full bg-[#1e2447] px-3 py-1.5 text-[9px] font-semibold text-white transition-opacity hover:opacity-90"
          >
            Log in
          </a>
        </div>

        <button
          className="md:hidden p-2 text-gray-700"
          onClick={() => setMobileOpen((value) => !value)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-gray-700"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#login"
              className="rounded-full bg-[#1e2447] px-4 py-2 text-center text-sm font-semibold text-white"
              onClick={() => setMobileOpen(false)}
            >
              Log in
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
