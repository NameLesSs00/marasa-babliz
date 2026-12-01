"use client";

import HeroSection from "./HeroSection";
import { HeroImageItem } from "@/models/heroImage";
import CategoriesSection from "./CategoriesSection";
import BestTripsSection from "./BestTripsSection";
import TopDestinationsSection from "./TopDestinationsSection";
import WhyChooseUsSection from "./WhyChooseUsSection";
import BlogSection from "./BlogSection";
import FaqSection from "./FaqSection";
import ReviewsSection from "./ReviewsSection";
import ReadyToDiscoverSection from "./ReadyToDiscoverSection";

interface HomePageProps {
  initialHeroImages?: HeroImageItem[];
}

export default function HomePage({ initialHeroImages }: HomePageProps) {
  return (
    <div className="w-full">
      <HeroSection initialHeroImages={initialHeroImages} />
      <CategoriesSection />
      <BestTripsSection />
      <TopDestinationsSection />
      <WhyChooseUsSection />
      <BlogSection />
      <ReviewsSection />
      <FaqSection />
      <ReadyToDiscoverSection />
    </div>
  );
}
