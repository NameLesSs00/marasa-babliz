"use client";

import ContactHero from "./ContactHero";
import ContactInfoCards from "./ContactInfoCards";
import ContactForm from "./ContactForm";
import ContactLocationMap from "./ContactLocationMap";
import FadeUp from "@/components/UserComp/Common/FadeUp";

export default function ContactPage() {
  return (
    <div className="w-full bg-[#f1fafb] min-h-screen">
      <ContactHero />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12 space-y-6 sm:space-y-8">
        <FadeUp delay={0}>
          <ContactInfoCards />
        </FadeUp>

        <div className="grid grid-cols-1 items-start gap-6 sm:gap-7 lg:grid-cols-[1.05fr_.95fr]">
          <FadeUp delay={0.06}>
            <div id="contact-form" className="scroll-mt-24">
              <ContactForm />
            </div>
          </FadeUp>
          <FadeUp delay={0.14}>
            <ContactLocationMap />
          </FadeUp>
        </div>
      </div>
    </div>
  );
}
