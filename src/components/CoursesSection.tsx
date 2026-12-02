"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { COURSES, type CourseId, type CourseItem } from "@/data/academyData";
import { CourseDetailModal } from "./CourseDetailModal";
import { Reveal } from "./Reveal";

interface CoursesSectionProps {
  onSelectCourseForEnquiry: (courseId: CourseId) => void;
}

export function CoursesSection({
  onSelectCourseForEnquiry,
}: CoursesSectionProps) {
  const [activeCourse, setActiveCourse] = useState<CourseItem | null>(null);

  return (
    <section
      id="courses"
      className="border-b border-hairline bg-offwhite py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-royal uppercase">
                <span className="h-2 w-2 rounded-full bg-saffron" aria-hidden="true" />
                Classroom Programmes · Std. XI &amp; XII
              </div>
              <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                Focused Courses for Every Science Goal.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate sm:text-base">
              Structured preparation across{" "}
              <strong className="font-semibold text-navy">
                IIT-JEE, NEET-UG, MHT-CET, and Maharashtra HSC / CBSE Boards
              </strong>{" "}
              with dedicated study plans and weekly testing.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-2">
          {COURSES.map((course, idx) => (
            <Reveal key={course.id} delayMs={idx * 75}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-white shadow-[0_6px_24px_rgba(20,33,61,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-royal/40 hover:shadow-[0_18px_40px_rgba(20,33,61,0.09)]">
                {/* Course Header Image */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy/5">
                  <Image
                    src={course.image}
                    alt={course.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy/75 via-navy/15 to-transparent"
                  />
                  <div className="absolute inset-x-5 bottom-4 flex flex-wrap items-end justify-between gap-2">
                    <div>
                      <span className="inline-block rounded-md bg-saffron px-2.5 py-1 text-[11px] font-bold tracking-wide text-navy uppercase">
                        {course.badge}
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
                        {course.title}
                      </h3>
                    </div>
                    <span className="rounded-md bg-navy/85 px-3 py-1 text-xs font-medium text-white/95 backdrop-blur-xs">
                      {course.targetStandards}
                    </span>
                  </div>
                </div>

                {/* Course Content Body */}
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm leading-relaxed text-slate sm:text-[15px]">
                    {course.shortDescription}
                  </p>

                  {/* Subjects */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold tracking-wide text-navy uppercase">
                      Subjects:
                    </span>
                    {course.subjects.map((subject) => (
                      <span
                        key={subject}
                        className="rounded-md border border-hairline bg-offwhite px-2.5 py-1 text-xs font-semibold text-navy"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>

                  {/* Key Focus Points */}
                  <ul className="mt-5 space-y-2.5 border-t border-hairline pt-4">
                    {course.keyFocus.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-ink"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-royal"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Actions */}
                  <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => onSelectCourseForEnquiry(course.id)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-royal px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-royal-hover"
                    >
                      Enquire for {course.title}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveCourse(course)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-hairline bg-offwhite px-4 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy/30 hover:bg-white"
                    >
                      <BookOpen className="h-4 w-4 text-royal" aria-hidden="true" />
                      Course Details
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <CourseDetailModal
        course={activeCourse}
        onClose={() => setActiveCourse(null)}
        onEnquireCourse={onSelectCourseForEnquiry}
      />
    </section>
  );
}
