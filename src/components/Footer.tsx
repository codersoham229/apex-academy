import React from "react";
import { CONTACT_INFO, NAV_LINKS } from "@/data/academyData";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-auto bg-navy-deep text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-white/12 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Academy Brand */}
          <div>
            <Logo variant="light" showTagline />
            <p className="mt-4 text-xs leading-relaxed text-white/70">
              Classroom coaching in Mumbai for IIT-JEE, NEET-UG, MHT-CET, and
              Std. XI–XII Science (HSC &amp; CBSE).
            </p>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="font-display text-xs font-bold tracking-wider text-saffron uppercase">
              Quick Links
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm text-white/75">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="font-display text-xs font-bold tracking-wider text-saffron uppercase">
              Programmes
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm text-white/75">
              <li>
                <a href="#courses" className="transition-colors hover:text-white">
                  IIT-JEE (Main &amp; Advanced)
                </a>
              </li>
              <li>
                <a href="#courses" className="transition-colors hover:text-white">
                  NEET-UG Coaching
                </a>
              </li>
              <li>
                <a href="#courses" className="transition-colors hover:text-white">
                  MHT-CET (PCM &amp; PCB)
                </a>
              </li>
              <li>
                <a href="#courses" className="transition-colors hover:text-white">
                  Std. XI–XII Science (HSC / CBSE)
                </a>
              </li>
              <li>
                <a href="#enquire" className="transition-colors hover:text-white">
                  Book Free Counselling
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div>
            <h3 className="font-display text-xs font-bold tracking-wider text-saffron uppercase">
              Mumbai Demo Centre
            </h3>
            <div className="mt-3.5 space-y-2 text-xs leading-relaxed text-white/75">
              <p>Dadar West, Mumbai 400028 (Fictional Demo Address)</p>
              <p>{CONTACT_INFO.phoneDisplay}</p>
              <p className="break-all">{CONTACT_INFO.emailDisplay}</p>
              <p>Mon–Sat: 8:00 AM – 8:00 PM</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-2 pt-6 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>© 2026 APEX ACADEMY. Illustrative Mumbai Coaching Demo.</p>
          <p className="font-semibold text-saffron">Concept Project by Smritora</p>
        </div>
      </div>
    </footer>
  );
}
