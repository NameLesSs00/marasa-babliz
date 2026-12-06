"use client";

import { motion, useReducedMotion } from "framer-motion";
import { TripTypeItem } from "@/models/tripType";
import { useLocale } from "@/shared/providers/LocaleProvider";
import HomeCategoryCard from "@/components/UserComp/Home/HomeCategoryCard";

interface TripTypeCardProps {
  tripType: TripTypeItem;
  index?: number;
}

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function TripTypeCard({
  tripType,
  index = 0,
}: TripTypeCardProps) {
  const { locale, dictionary } = useLocale();
  const shouldReduce = useReducedMotion();

  const exploreLabel =
    dictionary.homePage.categories.exploreTrips || "Explore";

  return (
    <motion.div
      initial={shouldReduce ? undefined : { opacity: 0, y: 28 }}
      whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: shouldReduce ? 0.15 : 0.55,
        delay: shouldReduce ? 0 : (index % 6) * 0.08,
        ease: BRAND_EASE,
      }}
      className="w-full"
    >
      <HomeCategoryCard
        type={tripType}
        locale={locale}
        exploreLabel={exploreLabel}
        layout="grid"
      />
    </motion.div>
  );
}
