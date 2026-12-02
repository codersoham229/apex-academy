import React from "react";
import Image from "next/image";
import {
  Lightbulb,
  PenTool,
  Compass,
  TrendingUp,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Reveal } from "./Reveal";

const PROGRESS_STAGES = [
  {
    step: "01",
    title: "Concept Clarity",
    description:
      "Clear classroom teaching builds Std. XI–XII fundamentals from scratch before advancing to tough problems.",
    icon: Lightbulb,
    cardBg: "bg-[#EDF3FC]",
    badgeBg: "bg-royal text-white",
    iconColor: "text-royal",
  },
  {
    step: "02",
    title: "Regular Practice",
    description:
      "Graded assignments, NCERT drills, and timed mock papers sharpen problem-solving speed every week.",
    icon: PenTool,
    cardBg: "bg-[#FDF4E6]",
    badgeBg: "bg-saffron text-navy",
    iconColor: "text-[#C97A16]",
  },
  {
    step: "03",
    title: "Personal Mentorship",
    description:
      "One-on-one error reviews and open doubt sessions help students overcome weak chapters early.",
    icon: Compass,
    cardBg: "bg-[#F8F7F3]",
    badgeBg: "bg-navy text-white",
    iconColor: "text-navy",
  },
  {
    step: "04",
    title: "Academic Progress",
    description:
      "Steady, measurable improvement in accuracy, confidence, and readiness for JEE, NEET, MHT-CET & Boards.",
    icon: TrendingUp,
    cardBg: "bg-[#EDF3FC]",
    badgeBg: "bg-royal text-white",
    iconColor: "text-royal",
  },
] as const;

export function ResultsSection() {
  return (
    <section
      id="results"
      className="relative overflow-hidden border-b border-hairline bg-white py-16 sm:py-22"
    >
      {/* Bright warm light-blue and cream background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 left-0 h-80 w-96 rounded-full bg-[#EDF3FC]/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-80 w-96 rounded-full bg-[#FDF4E6]/80 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Header + Motivating Student Photography Grid */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#EDF3FC] px-3.5 py-1.5 text-xs font-bold tracking-wide text-royal uppercase">
                <Sparkles className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
                Learning &amp; Student Progress
              </div>

              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:leading-[1.15]">
                Every Student&apos;s{" "}
                <span className="text-royal">Progress Matters.</span>
              </h2>

              <p className="mt-4 text-base leading-relaxed font-medium text-ink sm:text-lg">
                From building strong fundamentals to preparing for competitive
                examinations, every step forward counts.
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
                Instead of chasing shortcuts, we focus on consistent weekly
                growth—turning classroom curiosity into exam-day poise across
                Std. XI–XII Science, IIT-JEE, NEET-UG, and MHT-CET.
              </p>

              {/* Cheerful Illustrated Growth Milestone Ribbon */}
              <div className="mt-7 rounded-2xl bg-[#F8F7F3] p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold tracking-wider text-royal uppercase">
                      Continuous Improvement Cycle
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-navy">
                      Learn → Practice → Assess → Improve
                    </p>
                  </div>
                  <svg
                    viewBox="0 0 120 42"
                    className="h-10 w-28 shrink-0"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 34C26 32 38 22 58 20C78 18 92 10 112 6"
                      stroke="#2455A4"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <circle cx="14" cy="32" r="4.5" fill="#F2A541" />
                    <circle cx="48" cy="21" r="4.5" fill="#2455A4" />
                    <circle cx="80" cy="14" r="4.5" fill="#F2A541" />
                    <circle cx="112" cy="6" r="5.5" fill="#14213D" />
                  </svg>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <a
                    href="#enquire"
                    className="inline-flex items-center gap-2 rounded-xl bg-saffron px-5 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-saffron-hover"
                  >
                    Plan Your Study Roadmap
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#approach"
                    className="text-sm font-bold text-royal transition-colors hover:text-navy"
                  >
                    See 6-Stage Learning Cycle →
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Student Collaboration Photography */}
          <Reveal delayMs={80} className="lg:col-span-6">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -right-3 -bottom-3 hidden h-full w-full rounded-3xl bg-[#EDF3FC] sm:block"
              />
              <div className="relative overflow-hidden rounded-2xl bg-offwhite shadow-[0_20px_48px_rgba(20,33,61,0.10)]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/student-progress.jpg"
                    alt="Indian Class 11–12 students smiling and collaborating over JEE and NEET practice sheets at a sunlit study table"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FDF4E6] px-5 py-3.5 text-xs sm:text-sm">
                  <span className="font-semibold text-navy">
                    Peer Study, Practice Sheets &amp; Doubt Discussions
                  </span>
                  <span className="font-bold text-[#B86E11]">
                    Consistent Weekly Growth
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* 4 Colourful Progress Journey Highlights */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRESS_STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <Reveal key={stage.step} delayMs={90 + idx * 65}>
                <article
                  className={`flex h-full flex-col justify-between rounded-2xl ${stage.cardBg} p-6 transition-transform duration-200 hover:-translate-y-1`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center rounded-lg px-2.5 py-1 font-display text-xs font-extrabold ${stage.badgeBg}`}
                      >
                        Step {stage.step}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-xs">
                        <Icon
                          className={`h-5 w-5 ${stage.iconColor}`}
                          aria-hidden="true"
                        />
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-extrabold text-navy">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/80">
                      {stage.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
