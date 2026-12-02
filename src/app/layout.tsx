import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "APEX ACADEMY | IIT-JEE, NEET-UG, MHT-CET & Std. XI–XII Science Coaching in Mumbai",
  description:
    "Dream Big. Prepare Smart. Achieve More. Focused classroom coaching in Mumbai for IIT-JEE (Main & Advanced), NEET-UG, MHT-CET, and Std. XI–XII Science (HSC & CBSE). Concept project by Smritora.",
  keywords: [
    "Apex Academy Mumbai",
    "IIT JEE coaching Mumbai",
    "NEET UG classes",
    "MHT CET coaching PCM PCB",
    "Std XI XII Science HSC CBSE",
  ],
  openGraph: {
    title: "APEX ACADEMY | Mumbai Classroom Coaching for JEE, NEET, MHT-CET & XI–XII Science",
    description:
      "Structured classroom coaching for IIT-JEE, NEET-UG, MHT-CET, and Class XI–XII Science. Concept project by Smritora.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-ink selection:bg-saffron-tint selection:text-navy">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
