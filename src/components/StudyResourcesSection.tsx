"use client";

import React, { useEffect, useState } from "react";
import {
  FileText,
  ListChecks,
  FileSpreadsheet,
  Lightbulb,
  Bell,
  ArrowRight,
  X,
  CheckCircle2,
} from "lucide-react";
import {
  ANNOUNCEMENTS,
  STUDY_RESOURCES,
  type StudyResourceItem,
} from "@/data/academyData";
import { Reveal } from "./Reveal";

const RESOURCE_ICONS = {
  "res-material": FileText,
  "res-practice": ListChecks,
  "res-papers": FileSpreadsheet,
  "res-tips": Lightbulb,
} as const;

export function StudyResourcesSection() {
  const [selectedResource, setSelectedResource] =
    useState<StudyResourceItem | null>(null);

  useEffect(() => {
    if (!selectedResource) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedResource(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedResource]);

  return (
    <section
      id="resources"
      className="border-b border-hairline bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-royal uppercase">
                <span className="h-2 w-2 rounded-full bg-saffron" aria-hidden="true" />
                Study Resources &amp; Notices
              </div>
              <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                Academic Library &amp; Student Announcements
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-slate sm:text-sm">
              Sample academic resources demonstrating how study modules, DPPs,
              mock blueprints, and batch notices are organised for students.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left 4 Study Resource Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
            {STUDY_RESOURCES.map((item, idx) => {
              const Icon =
                RESOURCE_ICONS[item.id as keyof typeof RESOURCE_ICONS] ??
                FileText;
              return (
                <Reveal key={item.id} delayMs={idx * 65}>
                  <article className="flex h-full flex-col justify-between rounded-2xl border border-hairline bg-offwhite p-6 transition-all duration-200 hover:border-royal/40 hover:bg-white hover:shadow-md">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-saffron">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="rounded-md border border-hairline bg-white px-2.5 py-1 text-[11px] font-semibold text-royal">
                          {item.category}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-lg font-bold text-navy">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-slate">
                        {item.stream}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-hairline pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedResource(item)}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-royal transition-colors hover:text-navy"
                      >
                        {item.actionLabel}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Right Important Announcements Panel */}
          <Reveal delayMs={120} className="lg:col-span-4">
            <aside className="flex h-full flex-col justify-between rounded-2xl bg-navy p-6 text-white shadow-lg sm:p-7">
              <div>
                <div className="flex items-center gap-2.5 text-xs font-bold tracking-wider text-saffron uppercase">
                  <Bell className="h-4 w-4" aria-hidden="true" />
                  Important Announcements
                </div>
                <h3 className="mt-2 font-display text-xl font-extrabold text-white">
                  Notice Board (Demo)
                </h3>

                <ul className="mt-6 space-y-4">
                  {ANNOUNCEMENTS.map((notice) => (
                    <li
                      key={notice.id}
                      className="rounded-xl border border-white/12 bg-white/[0.05] p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-medium text-white/65">
                          {notice.dateLabel}
                        </span>
                        <span className="rounded bg-saffron px-2 py-0.5 text-[10px] font-bold text-navy">
                          {notice.tag}
                        </span>
                      </div>
                      <p className="mt-2 text-sm font-semibold leading-snug text-white">
                        {notice.title}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-white/12 pt-5">
                <a
                  href="#enquire"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-saffron px-4 py-3 text-sm font-bold text-navy transition-colors hover:bg-saffron-hover"
                >
                  Request Sample Study Schedule
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>

      {/* Resource Preview Demo Modal */}
      {selectedResource ? (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/65 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resource-modal-title"
          onClick={() => setSelectedResource(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl border border-hairline bg-white p-6 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedResource(null)}
              aria-label="Close resource preview"
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-hairline bg-offwhite text-navy hover:bg-hairline"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <span className="inline-flex rounded-md bg-saffron-tint px-3 py-1 text-xs font-bold text-navy">
              {selectedResource.category} · Demo Preview
            </span>
            <h3
              id="resource-modal-title"
              className="mt-3 pr-8 font-display text-xl font-extrabold text-navy"
            >
              {selectedResource.title}
            </h3>
            <p className="mt-2 text-sm text-slate">
              {selectedResource.description}
            </p>

            <div className="mt-5 rounded-xl border border-hairline bg-offwhite p-4">
              <p className="text-xs font-bold tracking-wider text-royal uppercase">
                Illustrative Sample Contents
              </p>
              <ul className="mt-3 space-y-2.5">
                {selectedResource.sampleTopics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-2.5 text-sm text-ink"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-royal"
                      aria-hidden="true"
                    />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setSelectedResource(null)}
                className="rounded-xl border border-hairline bg-white px-4 py-2.5 text-sm font-semibold text-navy hover:bg-offwhite"
              >
                Close
              </button>
              <a
                href="#enquire"
                onClick={() => setSelectedResource(null)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-royal px-5 py-2.5 text-sm font-semibold text-white hover:bg-royal-hover"
              >
                Enquire for Printed Material
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
