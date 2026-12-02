"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { CONTACT_INFO, NAV_LINKS } from "@/data/academyData";
import { Logo } from "./Logo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      {/* Top Academic Announcement Strip */}
      <div className="border-b border-white/10 bg-navy-deep text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <p className="flex items-center gap-2 text-white/85">
            <span
              className="inline-block h-2 w-2 rounded-full bg-saffron"
              aria-hidden="true"
            />
            <span>
              Classroom Coaching in Mumbai:{" "}
              <strong className="font-semibold text-white">
                IIT-JEE · NEET-UG · MHT-CET · Std. XI–XII Science
              </strong>
            </span>
          </p>
          <a
            href={CONTACT_INFO.phoneHref}
            className="hidden items-center gap-1.5 font-medium text-saffron transition-colors hover:text-white sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            {CONTACT_INFO.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-200 ${
          scrolled
            ? "border-b border-hairline bg-white/97 shadow-[0_6px_24px_rgba(20,33,61,0.08)] backdrop-blur-md"
            : "border-b border-hairline bg-white"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            className="shrink-0 rounded-lg focus-visible:outline-royal"
            aria-label="APEX ACADEMY Home"
          >
            <Logo variant="dark" />
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-5 xl:gap-6 lg:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-[13px] font-semibold text-ink/85 transition-colors duration-150 hover:text-royal xl:text-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center lg:flex">
            <a
              href="#enquire"
              className="inline-flex items-center gap-1.5 rounded-lg bg-saffron px-4 py-2.5 text-sm font-bold text-navy shadow-xs transition-all duration-150 hover:bg-saffron-hover active:scale-[0.99]"
            >
              Enquire Now
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-offwhite text-navy transition-colors hover:bg-hairline lg:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <div
          id="mobile-navigation"
          className={`overflow-hidden border-t border-hairline bg-white transition-all duration-200 lg:hidden ${
            mobileOpen ? "max-h-[480px] opacity-100" : "max-h-0 border-t-0 opacity-0"
          }`}
          aria-hidden={!mobileOpen}
        >
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-offwhite hover:text-royal"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#enquire"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-saffron px-4 py-3 text-sm font-bold text-navy transition-colors hover:bg-saffron-hover"
            >
              Enquire Now
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
