"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  FiArrowRight,
  FiChevronLeft,
  FiChevronRight,
  FiMapPin,
} from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { HeroImageItem } from "@/models/heroImage";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import SafeImage from "@/shared/components/SafeImage";
import HeroCompassStamp from "./HeroCompassStamp";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const AUTO_SLIDE_MS = 5000;
const FALLBACK_HERO_IMAGE = "/home/hero/diver-underwater.jpg";
const FALLBACK_HERO_SLIDE = {
  id: "local-hero-fallback",
  imageUrl: FALLBACK_HERO_IMAGE,
  title: "",
  description: "",
};

interface HeroSectionProps {
  initialHeroImages?: HeroImageItem[];
}

function splitHeroTitle(title: string): { prefix: string; highlight: string } | null {
  const trimmed = title.trim();
  if (!trimmed) return null;
  const parts = trimmed.split(/\s+/);
  if (parts.length < 2) return null;
  const highlight = parts.pop() || "";
  return { prefix: parts.join(" "), highlight };
}

export default function HeroSection({
  initialHeroImages = [],
}: HeroSectionProps) {
  const { locale, dictionary } = useLocale();
  const shouldReduce = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [failedImageUrls, setFailedImageUrls] = useState<Set<string>>(
    () => new Set()
  );
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const slides = useMemo(() => {
    const availableSlides = initialHeroImages.flatMap((item) => {
      const imageUrl = resolveApiImageUrl(item.imageUrl);
      return imageUrl
        ? [
            {
              id: item.id,
              imageUrl,
              title: item.title?.trim() || "",
              description: item.description?.trim() || "",
            },
          ]
        : [];
    });

    return availableSlides.length > 0
      ? availableSlides
      : [FALLBACK_HERO_SLIDE];
  }, [initialHeroImages]);

  useEffect(() => {
    if (activeIndex >= slides.length) {
      setActiveIndex(0);
    }
  }, [slides.length, activeIndex]);

  const startTimer = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (shouldReduce || isHovered || slides.length <= 1) return;
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, AUTO_SLIDE_MS);
  }, [shouldReduce, isHovered, slides.length]);

  useEffect(() => {
    startTimer();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [startTimer]);

  const currentSlide = slides[activeIndex] ?? slides[0];
  const currentImageSrc = failedImageUrls.has(currentSlide.imageUrl)
    ? FALLBACK_HERO_IMAGE
    : currentSlide.imageUrl;
  const heroDict = dictionary.homePage?.hero as
    | {
        eyebrow?: string;
        titlePart1?: string;
        titlePart2?: string;
        titleHighlight?: string;
        description?: string;
        exploreTrips?: string;
        exploreDestinations?: string;
        location?: string;
        scrollCue?: string;
        stampTop?: string;
        stampBottom?: string;
      }
    | undefined;

  const t = {
    eyebrow: heroDict?.eyebrow || "Egypt · Red Sea · Marsa Alam",
    titlePart1: heroDict?.titlePart1 || "Life is better",
    titleHighlight: heroDict?.titleHighlight || "underwater.",
    description:
      heroDict?.description ||
      "Dive into the extraordinary waters of Marsa Alam. From colorful house reefs to unforgettable adventures out at sea.",
    exploreTrips: heroDict?.exploreTrips || "Explore our trips",
    exploreDestinations:
      heroDict?.exploreDestinations || "Discover dive sites",
    location: heroDict?.location || "Marsa Alam, Egypt",
    scrollCue: heroDict?.scrollCue || "Scroll to explore",
    stampTop: heroDict?.stampTop || "THE RED SEA",
    stampBottom: heroDict?.stampBottom || "23° NORTH",
  };

  const parsedTitle = splitHeroTitle(currentSlide.title);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduce ? 0 : 0.12,
        delayChildren: shouldReduce ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduce ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: BRAND_EASE },
    },
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
    startTimer();
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
    startTimer();
  };

  return (
    <section
      id="home"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ fontFamily: '"Segoe UI", Arial, sans-serif' }}
      className="relative h-[520px] w-full overflow-hidden bg-[#09395a] text-white sm:h-[640px] lg:h-[780px]"
    >
      {/* Background Image */}
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={currentSlide.id}
          initial={shouldReduce ? undefined : { opacity: 0, scale: 1.03 }}
          animate={shouldReduce ? undefined : { opacity: 1, scale: 1 }}
          exit={shouldReduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <SafeImage
            src={currentImageSrc}
            alt={currentSlide.title || "Diver underwater in the Red Sea"}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[65%_50%] sm:object-[center_44%]"
            placeholderVariant="dark"
            placeholderSize="lg"
            onError={() => {
              if (currentSlide.imageUrl !== FALLBACK_HERO_IMAGE) {
                setFailedImageUrls((failedUrls) =>
                  failedUrls.has(currentSlide.imageUrl)
                    ? failedUrls
                    : new Set(failedUrls).add(currentSlide.imageUrl)
                );
              }
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #072b4ce8 0%, #073956d9 23%, #073c6777 54%, #063b6012 100%), linear-gradient(0deg, #05334b70, transparent 27%, transparent 82%, #032d4e9e)",
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Multi-slide controls when more than 1 slide exists */}
      {slides.length > 1 && (
        <div className="absolute right-6 bottom-20 z-20 flex items-center gap-2.5 lg:right-14 lg:bottom-24">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous hero slide"
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-xs transition hover:bg-black/60"
          >
            <FiChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-black/30 px-2.5 py-2 backdrop-blur-xs">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => {
                  setActiveIndex(idx);
                  startTimer();
                }}
                className={`h-2 cursor-pointer rounded-full transition-all ${
                  idx === activeIndex
                    ? "w-6 bg-[#e1f6fa]"
                    : "w-2 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next hero slide"
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-xs transition hover:bg-black/60"
          >
            <FiChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex h-full w-[calc(100%-36px)] max-w-[1240px] items-end md:w-[calc(100%-56px)] sm:items-center xl:w-[calc(100%-112px)]">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-[780px] pb-[76px] sm:pt-[44px] sm:pb-0"
        >
          <motion.div
            variants={itemVariants}
            className="mb-[15px] flex items-center gap-[10px] text-xs font-extrabold uppercase tracking-[0.15em] text-[#b5e8e4]"
          >
            <span className="inline-block h-[3px] w-[28px] rounded-[3px] bg-[#e1f6fa]" />
            <span>{t.eyebrow}</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            style={{ fontFamily: '"Segoe UI", Arial, sans-serif' }}
            className="max-w-[720px] text-[40px] font-extrabold leading-[1.02] tracking-[-0.045em] text-white sm:text-[51px] md:text-[64px] lg:text-[86px]"
          >
            {parsedTitle ? (
              <>
                <span>{parsedTitle.prefix}</span>
                <br />
                <em className="relative inline-block not-italic font-extrabold tracking-[-0.05em] text-[#e1f6fa] after:absolute after:left-1 after:-bottom-2 after:h-[9px] after:w-[95%] after:-rotate-2 after:rounded-[50%] after:border-t-[3px] after:border-[#e1f6fa] sm:after:-bottom-2.5">
                  {parsedTitle.highlight}
                </em>
              </>
            ) : currentSlide.title ? (
              currentSlide.title
            ) : (
              <>
                <span>{t.titlePart1}</span>
                <br />
                <em className="relative inline-block not-italic font-extrabold tracking-[-0.05em] text-[#e1f6fa] after:absolute after:left-1 after:-bottom-2 after:h-[9px] after:w-[95%] after:-rotate-2 after:rounded-[50%] after:border-t-[3px] after:border-[#e1f6fa] sm:after:-bottom-2.5">
                  {t.titleHighlight}
                </em>
              </>
            )}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-4 mb-5 max-w-[540px] text-[15px] leading-[1.55] text-[#e4f1ef] sm:mt-[35px] sm:mb-[34px] sm:text-[19px]"
          >
            {currentSlide.description || t.description}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-[14px]"
          >
            <Link
              href={`/${locale}/trips`}
              className="inline-flex min-h-12 items-center justify-center gap-3.5 rounded-full bg-[#e1f6fa] px-5 py-3 text-sm font-bold whitespace-nowrap text-[#122e43] transition hover:brightness-95 sm:min-h-[54px] sm:px-[25px] sm:py-[14px] sm:text-[15px]"
            >
              <span>{t.exploreTrips}</span>
              <FiArrowRight className="h-[18px] w-[18px]" />
            </Link>

            <Link
              href={`/${locale}/dive-sites`}
              className="inline-flex min-h-12 items-center justify-center gap-3.5 rounded-full border border-white bg-transparent px-5 py-3 text-sm font-bold whitespace-nowrap text-white transition hover:bg-white/10 sm:min-h-[54px] sm:px-[25px] sm:py-[14px] sm:text-[15px]"
            >
              <span>{t.exploreDestinations}</span>
              <FiArrowRight className="h-[18px] w-[18px]" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Bottom Location & Scroll Cue */}
        <div className="absolute right-0 bottom-[23px] left-0 flex items-center justify-between text-[13px] text-[#e4f1ef] sm:bottom-[32px]">
          <div className="flex items-center gap-2">
            <FiMapPin className="h-[18px] w-[18px] shrink-0" />
            <span>{t.location}</span>
          </div>
          <div className="hidden items-center gap-3 text-[10px] uppercase tracking-[0.12em] sm:flex">
            <span aria-hidden="true" className="h-[30px] w-px bg-white/60" />
            <span>{t.scrollCue}</span>
          </div>
        </div>

        {/* Right Compass Stamp */}
        <HeroCompassStamp topLabel={t.stampTop} bottomLabel={t.stampBottom} />
      </div>
    </section>
  );
}
