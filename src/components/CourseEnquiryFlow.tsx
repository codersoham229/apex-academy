"use client";

import React, { useState } from "react";
import type { CourseId } from "@/data/academyData";
import { CoursesSection } from "./CoursesSection";
import { AboutPillars } from "./AboutPillars";
import { AcademicApproach } from "./AcademicApproach";
import { ResultsSection } from "./ResultsSection";
import { FacultySection } from "./FacultySection";
import { StudyResourcesSection } from "./StudyResourcesSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { EnquirySection } from "./EnquirySection";

export function CourseEnquiryFlow() {
  const [selectedCourse, setSelectedCourse] = useState<CourseId | "">("");

  const handleSelectCourseForEnquiry = (courseId: CourseId) => {
    setSelectedCourse(courseId);
    const target = document.getElementById("enquire");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <CoursesSection
        onSelectCourseForEnquiry={handleSelectCourseForEnquiry}
      />
      <AboutPillars />
      <AcademicApproach />
      <ResultsSection />
      <FacultySection />
      <StudyResourcesSection />
      <TestimonialsSection />
      <EnquirySection
        selectedCourseFromParent={selectedCourse}
        onCourseSelectFromForm={setSelectedCourse}
      />
    </>
  );
}
