import React from "react";
import Image from "next/image";
import { BookOpenCheck } from "lucide-react";
import { FACULTY_PROFILES } from "@/data/academyData";
import { Reveal } from "./Reveal";

export function FacultySection() {
  return (
    <section
      id="faculty"
      className="border-b border-hairline bg-offwhite py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-royal uppercase">
                <span className="h-2 w-2 rounded-full bg-saffron" aria-hidden="true" />
                Dedicated Teaching Panel
              </div>
              <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                Faculty Mentors Who Teach With Clarity
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-slate sm:text-sm">
              All teacher cards below are editable sample profiles illustrating
              subject ownership without claiming unverified qualifications.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FACULTY_PROFILES.map((faculty, idx) => (
            <Reveal key={faculty.id} delayMs={idx * 75}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-white shadow-[0_4px_18px_rgba(20,33,61,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-royal/40 hover:shadow-[0_16px_34px_rgba(20,33,61,0.09)]">
                <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-navy/5">
                  <Image
                    src={faculty.image}
                    alt={faculty.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className={`object-cover ${
                      faculty.imageClassName ?? "object-top"
                    } transition-transform duration-500 group-hover:scale-[1.03]`}
                  />
                  <div className="absolute top-3 right-3">
                    <span className="rounded-md bg-white/92 px-2.5 py-1 text-[10px] font-bold tracking-wide text-navy shadow-xs backdrop-blur-xs">
                      {faculty.sampleLabel}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-royal-tint px-2.5 py-1 text-xs font-bold text-royal">
                      <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      {faculty.subject}
                    </span>
                    <span className="text-[11px] font-semibold text-slate">
                      {faculty.batchFocus}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-extrabold text-navy">
                    {faculty.name}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {faculty.bio}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
