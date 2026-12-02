import React from "react";
import { Quote } from "lucide-react";
import { DEMO_TESTIMONIALS } from "@/data/academyData";
import { Reveal } from "./Reveal";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="border-b border-hairline bg-offwhite py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-royal uppercase">
                <span className="h-2 w-2 rounded-full bg-saffron" aria-hidden="true" />
                Student &amp; Parent Voices
              </div>
              <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                Sample Student &amp; Parent Perspectives
              </h2>
            </div>
            <span className="inline-flex w-fit rounded-lg border border-hairline bg-white px-3 py-1.5 text-xs font-semibold text-slate">
              Demo content — replace with verified reviews
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {DEMO_TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 80}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-hairline bg-white p-6 shadow-xs transition-all duration-200 hover:border-royal/35 hover:shadow-md">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-saffron">
                      <Quote className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="rounded-md bg-saffron-tint px-2.5 py-1 text-[11px] font-bold text-navy">
                      {item.stream}
                    </span>
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-ink sm:text-[15px]">
                    {item.quote}
                  </blockquote>
                </div>

                <figcaption className="mt-5 border-t border-hairline pt-4 text-xs font-bold text-navy">
                  {item.speaker}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
