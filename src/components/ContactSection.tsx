import React from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { CONTACT_INFO } from "@/data/academyData";
import { Reveal } from "./Reveal";

export function ContactSection() {
  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumberRaw}?text=${encodeURIComponent(
    "Hello Apex Academy (Demo), I have an enquiry regarding Std. XI–XII Science / JEE / NEET / MHT-CET batches."
  )}`;

  return (
    <section id="contact" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-royal uppercase">
              <span className="h-2 w-2 rounded-full bg-saffron" aria-hidden="true" />
              Mumbai Centre &amp; Contact Details
            </div>
            <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Visit Our Mumbai Coaching Centre
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-base">
              Address, phone, and WhatsApp details below are clearly marked
              demo placeholders ready to be replaced with your live centre info.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Centre Details */}
          <Reveal className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-hairline bg-offwhite p-6 sm:p-8">
              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-saffron">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-royal uppercase">
                      {CONTACT_INFO.centreLabel}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed font-semibold text-navy">
                      {CONTACT_INFO.addressLines[0]}
                      <br />
                      {CONTACT_INFO.addressLines[1]}
                    </p>
                  </div>
                </div>

                {/* Phone & Email */}
                <div className="grid gap-5 border-t border-hairline pt-6 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-royal"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-bold text-navy">
                        Phone (Demo)
                      </p>
                      <a
                        href={CONTACT_INFO.phoneHref}
                        className="mt-0.5 block text-sm text-slate transition-colors hover:text-royal"
                      >
                        {CONTACT_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-royal"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-navy">
                        Email (Demo)
                      </p>
                      <a
                        href={CONTACT_INFO.emailHref}
                        className="mt-0.5 block break-all text-sm text-slate transition-colors hover:text-royal"
                      >
                        {CONTACT_INFO.emailDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-3 border-t border-hairline pt-6">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-royal"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold text-navy">Working Hours</p>
                    <ul className="mt-1.5 space-y-1 text-sm text-slate">
                      {CONTACT_INFO.hours.map((row) => (
                        <li key={row.days}>
                          <span className="font-semibold text-navy">
                            {row.days}:
                          </span>{" "}
                          {row.time}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* WhatsApp Contact Action */}
              <div className="mt-8 border-t border-hairline pt-6">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-navy px-5 py-3.5 text-sm font-bold text-white transition-all duration-150 hover:bg-royal sm:w-auto"
                >
                  <MessageCircle
                    className="h-4 w-4 text-saffron"
                    aria-hidden="true"
                  />
                  WhatsApp Enquiry
                </a>
                <p className="mt-2 font-mono text-[11px] text-slate">
                  Replaceable Indian contact: {CONTACT_INFO.whatsappDisplay}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Map Placeholder */}
          <Reveal delayMs={90} className="lg:col-span-6">
            <div className="relative flex h-full min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-navy/25 bg-offwhite p-8 text-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#E5E2DA_1px,transparent_1px),linear-gradient(to_bottom,#E5E2DA_1px,transparent_1px)] [background-size:36px_36px] opacity-65"
              />

              <div className="relative z-10 max-w-sm rounded-2xl border border-hairline bg-white/95 p-6 shadow-sm backdrop-blur-xs">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-saffron-tint text-navy">
                  <MapPin className="h-6 w-6 text-royal" aria-hidden="true" />
                </span>
                <p className="mt-4 text-[11px] font-bold tracking-wider text-royal uppercase">
                  Google Maps Placeholder
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-navy">
                  Dadar West, Mumbai (Fictional Demo Location)
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate">
                  A live Google Maps embed will appear here once your verified
                  Mumbai centre address and coordinates are configured.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
