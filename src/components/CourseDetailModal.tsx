"use client";

import React, { useEffect } from "react";
import { X, CheckCircle2, ArrowRight, Calendar } from "lucide-react";
import type { CourseItem } from "@/data/academyData";

interface CourseDetailModalProps {
  course: CourseItem | null;
  onClose: () => void;
  onEnquireCourse: (courseId: CourseItem["id"]) => void;
}

export function CourseDetailModal({
  course,
  onClose,
  onEnquireCourse,
}: CourseDetailModalProps) {
  useEffect(() => {
    if (!course) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [course, onClose]);

  if (!course) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-hairline bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close course details"
          className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-hairline bg-offwhite text-navy transition-colors hover:bg-hairline"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <span className="inline-flex rounded-md bg-saffron-tint px-3 py-1 text-xs font-bold text-navy">
          {course.badge}
        </span>

        <h3
          id="course-modal-title"
          className="mt-3 pr-10 font-display text-2xl font-extrabold text-navy"
        >
          {course.title}
        </h3>
        <p className="mt-1 text-xs font-semibold text-royal">
          {course.targetStandards}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-slate">
          {course.shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {course.subjects.map((subj) => (
            <span
              key={subj}
              className="rounded-lg border border-hairline bg-offwhite px-3 py-1 text-xs font-semibold text-navy"
            >
              {subj}
            </span>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-hairline bg-offwhite p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-navy">
            <Calendar className="h-4 w-4 text-royal" aria-hidden="true" />
            <span>{course.scheduleSummary}</span>
          </div>
          <ul className="mt-3 space-y-2.5">
            {course.curriculumPoints.map((point) => (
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
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-hairline bg-white px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-offwhite"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onEnquireCourse(course.id);
              onClose();
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-royal px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-royal-hover"
          >
            Book Counselling for {course.title}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
