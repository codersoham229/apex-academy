import React from "react";
import { ACADEMIC_APPROACH_STEPS } from "@/data/academyData";
import { Reveal } from "./Reveal";

export function AcademicApproach() {
  return (
    <section
      id="approach"
      className="border-b border-hairline bg-navy py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-saffron uppercase">
                <span className="h-2 w-2 rounded-full bg-saffron" aria-hidden="true" />
                Our Teaching Methodology
              </div>
              <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                The 6-Stage Academic Learning Cycle
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
              Every chapter moves systematically from classroom clarity to
              exam-ready confidence through a repeatable six-step routine.
            </p>
          </div>
        </Reveal>

        {/* Structured Horizontal/Vertical Stepper Timeline */}
        <div className="relative mt-12">
          {/* Desktop Connector Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 right-8 left-8 hidden h-0.5 bg-white/15 lg:block"
          />

          <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6 lg:gap-4">
            {ACADEMIC_APPROACH_STEPS.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 70}>
                <li className="relative flex h-full flex-row items-start gap-4 rounded-xl border border-white/12 bg-white/[0.04] p-4 lg:flex-col lg:gap-3 lg:border-0 lg:bg-transparent lg:p-0">
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-saffron bg-navy font-display text-sm font-extrabold text-saffron shadow-sm">
                    {item.step}
                  </div>
                  <div className="lg:pt-2">
                    <h3 className="font-display text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/75 sm:text-[13px]">
                      {item.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
