"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  AlertCircle,
  Send,
  CalendarClock,
  ShieldCheck,
  RotateCcw,
  MessageCircle,
} from "lucide-react";
import { CONTACT_INFO, type CourseId } from "@/data/academyData";
import { Reveal } from "./Reveal";

interface EnquirySectionProps {
  selectedCourseFromParent: CourseId | "";
  onCourseSelectFromForm: (courseId: CourseId | "") => void;
}

interface FormState {
  studentName: string;
  parentName: string;
  phone: string;
  email: string;
  course: string;
  currentStandard: string;
  preferredTime: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const COURSE_LABELS: Record<CourseId, string> = {
  "iit-jee": "IIT-JEE (Main & Advanced)",
  "neet-ug": "NEET-UG",
  "mht-cet": "MHT-CET (PCM / PCB)",
  "science-11-12": "Class XI–XII Science (HSC / CBSE)",
};

const LABEL_TO_COURSE_ID: Record<string, CourseId> = {
  "IIT-JEE (Main & Advanced)": "iit-jee",
  "NEET-UG": "neet-ug",
  "MHT-CET (PCM / PCB)": "mht-cet",
  "Class XI–XII Science (HSC / CBSE)": "science-11-12",
};

function validateForm(values: FormState): FormErrors {
  const errors: FormErrors = {};

  if (!values.studentName.trim() || values.studentName.trim().length < 2) {
    errors.studentName =
      "Please enter the student's full name (minimum 2 characters).";
  }

  const digitsOnly = values.phone.replace(/\D/g, "");
  if (!digitsOnly) {
    errors.phone = "Please enter a contact phone number.";
  } else if (digitsOnly.length < 10 || digitsOnly.length > 13) {
    errors.phone =
      "Enter a valid 10-digit Indian mobile number (with optional +91 code).";
  }

  if (values.email.trim()) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      errors.email = "Please enter a valid email address or leave blank.";
    }
  }

  if (!values.course) {
    errors.course = "Please select the course you are interested in.";
  }

  if (!values.currentStandard) {
    errors.currentStandard = "Please select the student's current standard.";
  }

  if (!values.preferredTime) {
    errors.preferredTime = "Please choose a preferred contact time.";
  }

  return errors;
}

export function EnquirySection({
  selectedCourseFromParent,
  onCourseSelectFromForm,
}: EnquirySectionProps) {
  const [form, setForm] = useState<Omit<FormState, "course">>({
    studentName: "",
    parentName: "",
    phone: "",
    email: "",
    currentStandard: "",
    preferredTime: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<FormState | null>(
    null
  );

  const selectedCourseLabel = selectedCourseFromParent
    ? COURSE_LABELS[selectedCourseFromParent]
    : "";

  const currentValues: FormState = {
    ...form,
    course: selectedCourseLabel,
  };

  const handleChange = (field: keyof FormState, value: string) => {
    if (field === "course") {
      onCourseSelectFromForm(LABEL_TO_COURSE_ID[value] ?? "");
      if (submitAttempted) {
        setErrors(validateForm({ ...currentValues, course: value }));
      }
      if (submittedSummary) setSubmittedSummary(null);
      return;
    }

    const updated = { ...form, [field]: value };
    setForm(updated);
    if (submitAttempted) {
      setErrors(validateForm({ ...updated, course: selectedCourseLabel }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitAttempted(true);
    const validationErrors = validateForm(currentValues);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedSummary(null);
      return;
    }

    setSubmittedSummary({ ...currentValues });
  };

  const handleReset = () => {
    setForm({
      studentName: "",
      parentName: "",
      phone: "",
      email: "",
      currentStandard: "",
      preferredTime: "",
    });
    onCourseSelectFromForm("");
    setErrors({});
    setSubmitAttempted(false);
    setSubmittedSummary(null);
  };

  const errorCount = Object.values(errors).filter(Boolean).length;
  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumberRaw}?text=${encodeURIComponent(
    `Hello Apex Academy (Demo), I would like to book free academic counselling${
      selectedCourseLabel ? ` for ${selectedCourseLabel}` : ""
    }.`
  )}`;

  return (
    <section
      id="enquire"
      className="border-b border-hairline bg-navy py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Counselling Info Column */}
          <Reveal className="lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-saffron uppercase">
                <span className="h-2 w-2 rounded-full bg-saffron" aria-hidden="true" />
                Admissions &amp; Academic Guidance
              </div>
              <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Book a Free Academic Counselling Session
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                Speak with an academic advisor to plan the right balance across
                Std. XI–XII Science boards and IIT-JEE, NEET-UG, or MHT-CET
                preparation.
              </p>

              <div className="mt-7 space-y-4">
                <div className="flex items-start gap-3.5 rounded-xl border border-white/15 bg-white/[0.06] p-4">
                  <CalendarClock
                    className="mt-0.5 h-5 w-5 shrink-0 text-saffron"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-sm font-bold text-white">
                      Batch Timings &amp; Stream Guidance
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/75">
                      Review batch schedules, HSC/CBSE syllabus coordination,
                      and weekly testing patterns before enrolling.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-white/15 bg-white/[0.06] p-4">
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-saffron"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-sm font-bold text-white">
                      Front-End Demo Verification
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/75">
                      This form validates all inputs in your browser. No backend
                      is connected, so submitted details are not stored or sent.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-saffron/35 bg-navy-deep p-4">
                  <p className="text-xs font-semibold text-white/85">
                    Prefer instant messaging? Connect on WhatsApp:
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-saffron px-5 py-3 text-sm font-bold text-navy transition-colors hover:bg-saffron-hover sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp Enquiry
                  </a>
                  <p className="mt-2 font-mono text-[11px] text-white/65">
                    Replaceable demo number: {CONTACT_INFO.whatsappDisplay}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Form Card */}
          <Reveal delayMs={90} className="lg:col-span-7">
            <div className="rounded-2xl border border-hairline bg-white p-6 text-ink shadow-2xl sm:p-8">
              {submittedSummary ? (
                <div role="status" aria-live="polite" className="space-y-5">
                  <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-base font-bold">
                        Counselling Request Validated (Demo Only)
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-emerald-900">
                        All fields passed front-end validation. Because no
                        backend is connected to this demo site, your enquiry was{" "}
                        <strong>not stored or transmitted</strong>.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-3 rounded-xl border border-hairline bg-offwhite p-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-slate">Student Name</dt>
                      <dd className="font-semibold text-navy">
                        {submittedSummary.studentName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate">Phone Number</dt>
                      <dd className="font-semibold text-navy">
                        {submittedSummary.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate">Course Interested In</dt>
                      <dd className="font-semibold text-navy">
                        {submittedSummary.course}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate">Current Standard</dt>
                      <dd className="font-semibold text-navy">
                        {submittedSummary.currentStandard}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate">Preferred Contact Time</dt>
                      <dd className="font-semibold text-navy">
                        {submittedSummary.preferredTime}
                      </dd>
                    </div>
                    {submittedSummary.parentName.trim() ? (
                      <div>
                        <dt className="text-xs text-slate">Parent Name</dt>
                        <dd className="font-semibold text-navy">
                          {submittedSummary.parentName}
                        </dd>
                      </div>
                    ) : null}
                    {submittedSummary.email.trim() ? (
                      <div>
                        <dt className="text-xs text-slate">Email</dt>
                        <dd className="font-semibold text-navy break-all">
                          {submittedSummary.email}
                        </dd>
                      </div>
                    ) : null}
                  </dl>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmittedSummary(null)}
                      className="inline-flex items-center gap-2 rounded-xl border border-hairline bg-white px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-offwhite"
                    >
                      Edit Details
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-royal"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      Submit Another Demo Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-hairline pb-4">
                    <h3 className="font-display text-xl font-extrabold text-navy">
                      Student Counselling &amp; Enquiry Form
                    </h3>
                    <p className="mt-1 text-xs text-slate">
                      Fields marked with <span className="text-red-600">*</span>{" "}
                      are required.
                    </p>
                  </div>

                  {submitAttempted && errorCount > 0 ? (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
                        aria-hidden="true"
                      />
                      <span>
                        Please review the {errorCount} highlighted{" "}
                        {errorCount === 1 ? "field" : "fields"} below before
                        submitting.
                      </span>
                    </div>
                  ) : null}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Student Name */}
                    <div>
                      <label
                        htmlFor="studentName"
                        className="block text-xs font-bold text-navy"
                      >
                        Student Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="studentName"
                        name="studentName"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.studentName}
                        onChange={(e) =>
                          handleChange("studentName", e.target.value)
                        }
                        aria-invalid={Boolean(errors.studentName)}
                        aria-describedby={
                          errors.studentName ? "studentName-error" : undefined
                        }
                        placeholder="e.g. Aditya Kulkarni"
                        className={`mt-1.5 w-full rounded-xl border bg-offwhite/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-slate/60 transition-colors focus:bg-white ${
                          errors.studentName
                            ? "border-red-400 focus:border-red-500"
                            : "border-hairline focus:border-royal"
                        }`}
                      />
                      {errors.studentName ? (
                        <p
                          id="studentName-error"
                          className="mt-1.5 text-xs text-red-600"
                        >
                          {errors.studentName}
                        </p>
                      ) : null}
                    </div>

                    {/* Parent Name (Optional) */}
                    <div>
                      <label
                        htmlFor="parentName"
                        className="block text-xs font-bold text-navy"
                      >
                        Parent Name{" "}
                        <span className="font-normal text-slate">(optional)</span>
                      </label>
                      <input
                        id="parentName"
                        name="parentName"
                        type="text"
                        value={form.parentName}
                        onChange={(e) =>
                          handleChange("parentName", e.target.value)
                        }
                        placeholder="e.g. Sanjay Kulkarni"
                        className="mt-1.5 w-full rounded-xl border border-hairline bg-offwhite/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-slate/60 transition-colors focus:border-royal focus:bg-white"
                      />
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-bold text-navy"
                      >
                        Phone Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? "phone-error" : undefined
                        }
                        placeholder="+91 98200 XXXXX"
                        className={`mt-1.5 w-full rounded-xl border bg-offwhite/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-slate/60 transition-colors focus:bg-white ${
                          errors.phone
                            ? "border-red-400 focus:border-red-500"
                            : "border-hairline focus:border-royal"
                        }`}
                      />
                      {errors.phone ? (
                        <p
                          id="phone-error"
                          className="mt-1.5 text-xs text-red-600"
                        >
                          {errors.phone}
                        </p>
                      ) : null}
                    </div>

                    {/* Email (Optional) */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-bold text-navy"
                      >
                        Email{" "}
                        <span className="font-normal text-slate">(optional)</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "email-error" : undefined
                        }
                        placeholder="student@example.com"
                        className={`mt-1.5 w-full rounded-xl border bg-offwhite/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-slate/60 transition-colors focus:bg-white ${
                          errors.email
                            ? "border-red-400 focus:border-red-500"
                            : "border-hairline focus:border-royal"
                        }`}
                      />
                      {errors.email ? (
                        <p
                          id="email-error"
                          className="mt-1.5 text-xs text-red-600"
                        >
                          {errors.email}
                        </p>
                      ) : null}
                    </div>

                    {/* Course Interested In */}
                    <div>
                      <label
                        htmlFor="course"
                        className="block text-xs font-bold text-navy"
                      >
                        Course Interested In{" "}
                        <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="course"
                        name="course"
                        required
                        value={selectedCourseLabel}
                        onChange={(e) => handleChange("course", e.target.value)}
                        aria-invalid={Boolean(errors.course)}
                        aria-describedby={
                          errors.course ? "course-error" : undefined
                        }
                        className={`mt-1.5 w-full rounded-xl border bg-offwhite/60 px-3.5 py-2.5 text-sm text-ink transition-colors focus:bg-white ${
                          errors.course
                            ? "border-red-400 focus:border-red-500"
                            : "border-hairline focus:border-royal"
                        }`}
                      >
                        <option value="">Select course</option>
                        <option value="IIT-JEE (Main & Advanced)">
                          IIT-JEE (Main &amp; Advanced)
                        </option>
                        <option value="NEET-UG">NEET-UG</option>
                        <option value="MHT-CET (PCM / PCB)">
                          MHT-CET (PCM / PCB)
                        </option>
                        <option value="Class XI–XII Science (HSC / CBSE)">
                          Class XI–XII Science (HSC / CBSE)
                        </option>
                      </select>
                      {errors.course ? (
                        <p
                          id="course-error"
                          className="mt-1.5 text-xs text-red-600"
                        >
                          {errors.course}
                        </p>
                      ) : null}
                    </div>

                    {/* Current Standard */}
                    <div>
                      <label
                        htmlFor="currentStandard"
                        className="block text-xs font-bold text-navy"
                      >
                        Current Standard <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="currentStandard"
                        name="currentStandard"
                        required
                        value={form.currentStandard}
                        onChange={(e) =>
                          handleChange("currentStandard", e.target.value)
                        }
                        aria-invalid={Boolean(errors.currentStandard)}
                        aria-describedby={
                          errors.currentStandard
                            ? "currentStandard-error"
                            : undefined
                        }
                        className={`mt-1.5 w-full rounded-xl border bg-offwhite/60 px-3.5 py-2.5 text-sm text-ink transition-colors focus:bg-white ${
                          errors.currentStandard
                            ? "border-red-400 focus:border-red-500"
                            : "border-hairline focus:border-royal"
                        }`}
                      >
                        <option value="">Select standard</option>
                        <option value="Std. X (Moving to Std. XI)">
                          Std. X (Moving to Std. XI)
                        </option>
                        <option value="Std. XI">Std. XI</option>
                        <option value="Std. XII">Std. XII</option>
                        <option value="Repeater / Dropper Batch">
                          Repeater / Dropper Batch
                        </option>
                      </select>
                      {errors.currentStandard ? (
                        <p
                          id="currentStandard-error"
                          className="mt-1.5 text-xs text-red-600"
                        >
                          {errors.currentStandard}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  {/* Preferred Contact Time */}
                  <div>
                    <label
                      htmlFor="preferredTime"
                      className="block text-xs font-bold text-navy"
                    >
                      Preferred Contact Time{" "}
                      <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="preferredTime"
                      name="preferredTime"
                      required
                      value={form.preferredTime}
                      onChange={(e) =>
                        handleChange("preferredTime", e.target.value)
                      }
                      aria-invalid={Boolean(errors.preferredTime)}
                      aria-describedby={
                        errors.preferredTime ? "preferredTime-error" : undefined
                      }
                      className={`mt-1.5 w-full rounded-xl border bg-offwhite/60 px-3.5 py-2.5 text-sm text-ink transition-colors focus:bg-white ${
                        errors.preferredTime
                          ? "border-red-400 focus:border-red-500"
                          : "border-hairline focus:border-royal"
                      }`}
                    >
                      <option value="">Select preferred time slot</option>
                      <option value="Morning (9:00 AM – 12:00 PM)">
                        Morning (9:00 AM – 12:00 PM)
                      </option>
                      <option value="Afternoon (12:00 PM – 4:00 PM)">
                        Afternoon (12:00 PM – 4:00 PM)
                      </option>
                      <option value="Evening (4:00 PM – 8:00 PM)">
                        Evening (4:00 PM – 8:00 PM)
                      </option>
                    </select>
                    {errors.preferredTime ? (
                      <p
                        id="preferredTime-error"
                        className="mt-1.5 text-xs text-red-600"
                      >
                        {errors.preferredTime}
                      </p>
                    ) : null}
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-royal px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-150 hover:bg-royal-hover active:scale-[0.99]"
                    >
                      Book Free Counselling
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
