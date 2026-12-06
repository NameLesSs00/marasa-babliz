"use client";

import AboutHero from "./AboutHero";
import AboutWhoWeAre from "./AboutWhoWeAre";
import AboutFleetSection from "./AboutFleetSection";
import AboutMission from "./AboutMission";
import AboutWhatWeOffer from "./AboutWhatWeOffer";
import AboutVision from "./AboutVision";
import AboutSiteInformation from "./AboutSiteInformation";
import FadeUp from "@/components/UserComp/Common/FadeUp";

export default function AboutPage() {
  return (
    <div className="min-h-screen w-full bg-[#f1fafb]">
      <AboutHero />

      <div className="mx-auto max-w-[1240px] space-y-8 px-4 py-8 sm:space-y-10 sm:px-6 sm:py-12 lg:space-y-12 lg:px-8 lg:py-14">
        <FadeUp delay={0}>
          <AboutWhoWeAre />
        </FadeUp>

        <FadeUp delay={0.06}>
          <AboutFleetSection />
        </FadeUp>

        <FadeUp delay={0.04}>
          <AboutWhatWeOffer />
        </FadeUp>

        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2 lg:gap-6">
          <FadeUp delay={0.04} className="h-full">
            <AboutMission />
          </FadeUp>
          <FadeUp delay={0.08} className="h-full">
            <AboutVision />
          </FadeUp>
        </div>

        <FadeUp delay={0.1}>
          <AboutSiteInformation />
        </FadeUp>
      </div>
    </div>
  );
}
