"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { STUDIO_CONFIG } from "@/lib/studioConfig";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/[0.08] bg-[#F5F5F7]/85 backdrop-blur-md">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-10"
      >
        <Link
          href="#home"
          className="shrink-0 text-xs font-semibold tracking-[0.22em] text-[#1D1D1F] transition-opacity duration-200 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D1D1F] sm:text-sm"
        >
          {STUDIO_CONFIG.brandName}
        </Link>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-6 md:flex lg:gap-8">
          {STUDIO_CONFIG.navLinks.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="text-sm font-normal tracking-tight text-[#1D1D1F]/70 transition-colors duration-200 hover:text-[#1D1D1F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D1D1F]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile menu toggle */}
        <button
          ref={toggleButtonRef}
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={
            mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1D1D1F] transition-colors duration-200 hover:bg-black/[0.05] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F] md:hidden"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            className="h-5 w-5"
          >
            {mobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 8h16M4 16h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-black/[0.08] bg-[#F5F5F7] px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-3">
            {STUDIO_CONFIG.navLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 text-base font-normal text-[#1D1D1F]/80 transition-colors duration-200 hover:text-[#1D1D1F]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
