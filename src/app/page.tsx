import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { CourseEnquiryFlow } from "@/components/CourseEnquiryFlow";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { WhatsAppBubble } from "@/components/WhatsAppBubble";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <CourseEnquiryFlow />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppBubble />
    </div>
  );
}
