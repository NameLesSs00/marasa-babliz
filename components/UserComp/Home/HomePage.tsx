"use client";

import HeroSection from "./HeroSection";
import { HeroImageItem } from "@/models/heroImage";
import TrustStripSection from "./TrustStripSection";
import CategoriesSection from "./CategoriesSection";
import BestTripsSection from "./BestTripsSection";
import TopDestinationsSection from "./TopDestinationsSection";
import WhyChooseUsSection from "./WhyChooseUsSection";
import GallerySection from "./GallerySection";
import ReviewsSection from "./ReviewsSection";
import BlogSection from "./BlogSection";
import FaqSection from "./FaqSection";
import ReadyToDiscoverSection from "./ReadyToDiscoverSection";

interface HomePageProps {
  initialHeroImages?: HeroImageItem[];
}

export default function HomePage({ initialHeroImages }: HomePageProps) {
  return (
    <div className="w-full">
      <HeroSection initialHeroImages={initialHeroImages} />
      <TrustStripSection />
      <CategoriesSection />
      <TopDestinationsSection />
      <BestTripsSection />
      <WhyChooseUsSection />
      <GallerySection />
      <ReviewsSection />
      <BlogSection />
      <FaqSection />
      <ReadyToDiscoverSection />
    </div>
  );
}
