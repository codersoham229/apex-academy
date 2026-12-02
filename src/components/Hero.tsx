import React from "react";
import Image from "next/image";
import { ArrowRight, CalendarCheck, Atom, Stethoscope, Target, BookOpen } from "lucide-react";
import { HERO_STRIP_STREAMS } from "@/data/academyData";

const STREAM_ICONS = {
  JEE: Atom,
  NEET: Stethoscope,
  CET: Target,
  "XI–XII": BookOpen,
} as const;

export function Hero() {
  return (
    <section id="home" className="relative bg-navy text-white">
      {/* Main Hero Banner */}
      <div className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(36,85,164,0.35),transparent_55%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Content */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 rounded-md border border-saffron/40 bg-saffron/15 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-saffron uppercase">
                Mumbai Classroom Coaching · Std. XI &amp; XII
              </div>

              <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[3.15rem] lg:leading-[1.12]">
                Dream Big. Prepare Smart.{" "}
                <span className="text-saffron">Achieve More.</span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                Focused classroom coaching for{" "}
                <strong className="font-semibold text-white">
                  JEE, NEET, MHT-CET and Class XI–XII Science.
                </strong>{" "}
                Built on concept clarity, disciplined testing, and personal
                mentorship for Mumbai students and parents.
              </p>

              {/* Hero CTAs */}
              <div className="mt-7 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href="#courses"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-saffron px-6 py-3.5 text-sm font-bold text-navy shadow-sm transition-all duration-150 hover:bg-saffron-hover active:scale-[0.99]"
                >
                  Explore Our Courses
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#enquire"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-white/20 active:scale-[0.99]"
                >
                  <CalendarCheck className="h-4 w-4 text-saffron" aria-hidden="true" />
                  Book a Free Counselling Session
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/15 pt-5 text-xs text-white/80">
                <span>Concept-First Teaching</span>
                <span className="hidden h-1 w-1 rounded-full bg-saffron sm:inline-block" aria-hidden="true" />
                <span>HSC &amp; CBSE Aligned</span>
                <span className="hidden h-1 w-1 rounded-full bg-saffron sm:inline-block" aria-hidden="true" />
                <span>Weekly Mock Tests</span>
              </div>
            </div>

            {/* Right Classroom Photograph */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border-2 border-white/15 bg-navy-deep shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/hero-classroom.jpg"
                    alt="Indian students seated at desks in a classroom with their teacher guiding them"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-navy-deep px-4 py-3 text-xs text-white/85 sm:px-5">
                  <span className="font-medium">
                    Structured Classroom Guidance · Std. XI &amp; XII Science
                  </span>
                  <span className="font-semibold text-saffron">
                    Admissions Open (Demo)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Academic Information Strip Below Hero */}
      <div className="border-b border-hairline bg-white text-ink">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {HERO_STRIP_STREAMS.map((stream) => {
              const Icon = STREAM_ICONS[stream.code];
              return (
                <a
                  key={stream.code}
                  href="#courses"
                  className="group flex items-center gap-3.5 rounded-xl border border-hairline bg-offwhite px-4 py-3.5 transition-all duration-150 hover:border-royal/40 hover:bg-white hover:shadow-xs"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy text-saffron transition-colors group-hover:bg-royal group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-navy">
                      {stream.title}
                    </p>
                    <p className="truncate text-xs text-slate">
                      {stream.subtitle}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
