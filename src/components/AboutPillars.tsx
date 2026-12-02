import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  GraduationCap,
  HeartHandshake,
  ClipboardCheck,
  MessageCircleHeart,
} from "lucide-react";
import { Reveal } from "./Reveal";

const TEACHING_FEATURES = [
  {
    title: "Experienced Faculty",
    description:
      "Approachable teachers who explain Physics, Chemistry, Maths & Biology visually.",
    icon: GraduationCap,
    pillBg: "bg-[#EDF3FC]",
    iconColor: "text-royal",
    accentBar: "bg-royal",
  },
  {
    title: "Personal Attention",
    description:
      "Focused batch sizes where mentors know every student's pace and strengths.",
    icon: HeartHandshake,
    pillBg: "bg-[#FDF4E6]",
    iconColor: "text-[#C97A16]",
    accentBar: "bg-saffron",
  },
  {
    title: "Regular Practice Tests",
    description:
      "Chapter-wise quizzes and weekly mocks that build exam confidence steadily.",
    icon: ClipboardCheck,
    pillBg: "bg-[#EDF3FC]",
    iconColor: "text-royal",
    accentBar: "bg-royal",
  },
  {
    title: "Doubt-Solving Support",
    description:
      "Welcoming post-lecture doubt clinics so students ask questions freely.",
    icon: MessageCircleHeart,
    pillBg: "bg-[#FDF4E6]",
    iconColor: "text-[#C97A16]",
    accentBar: "bg-saffron",
  },
] as const;

export function AboutPillars() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-hairline bg-white py-16 sm:py-22"
    >
      {/* Subtle warm cream & sky ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-80 w-1/2 bg-[radial-gradient(ellipse_at_top_right,#FDF4E6_0%,transparent_70%)] opacity-80"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Editorial Showcase: 7-col Photo + 5-col Story */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <div className="relative">
              {/* Warm saffron offset accent frame */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -left-3 hidden h-full w-full rounded-3xl bg-[#FDF4E6] sm:block"
              />
              <div className="relative overflow-hidden rounded-2xl bg-offwhite shadow-[0_20px_48px_rgba(20,33,61,0.10)]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/about-classroom.jpg"
                    alt="Indian coaching teacher leaning in to explain a Physics diagram to two smiling Std. XI–XII students in a Mumbai classroom"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 bg-[#F8F7F3] px-5 py-3.5 text-xs sm:text-sm">
                  <span className="font-semibold text-navy">
                    Interactive Classroom Mentorship in Mumbai
                  </span>
                  <span className="font-semibold text-royal">
                    Small-Batch Guidance
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FDF4E6] px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#B86E11] uppercase">
                <span className="h-2 w-2 rounded-full bg-saffron" aria-hidden="true" />
                About Us · Life at Apex Academy
              </div>

              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:leading-[1.16]">
                More Than Just Classes.{" "}
                <span className="text-royal">A Place to Grow.</span>
              </h2>

              <p className="mt-4 text-base leading-relaxed font-medium text-ink sm:text-lg">
                A supportive learning environment where students build confidence,
                strengthen concepts, ask questions freely, and prepare for their
                academic goals.
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate sm:text-[15px]">
                From Std. XI orientation to final JEE, NEET, MHT-CET, and HSC/CBSE
                revision, teachers sit beside students to untangle tricky
                numericals and keep motivation steady.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#enquire"
                  className="inline-flex items-center gap-2 rounded-xl bg-royal px-5 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-royal-hover"
                >
                  Visit Our Centre
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#faculty"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-navy transition-colors hover:text-royal"
                >
                  Meet Our Faculty
                  <ArrowRight className="h-4 w-4 text-saffron" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Unified Strip of 4 Key Teaching Features */}
        <Reveal delayMs={120}>
          <div className="mt-14 rounded-2xl bg-[#F8F7F3] p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-hairline">
              {TEACHING_FEATURES.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className={`flex flex-col ${
                      index > 0 ? "lg:pl-7" : ""
                    } ${index < TEACHING_FEATURES.length - 1 ? "lg:pr-7" : ""}`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${feature.pillBg} ${feature.iconColor}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-1 w-7 rounded-full ${feature.accentBar}`}
                      />
                    </div>
                    <h3 className="mt-4 font-display text-base font-extrabold text-navy">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
