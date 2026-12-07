"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { LuMapPin, LuShield, LuUsers, LuHeart } from "react-icons/lu";
import { useLocale } from "@/shared/providers/LocaleProvider";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function WhyChooseUsSection() {
  const { locale, dictionary } = useLocale();
  const shouldReduce = useReducedMotion();
  const w = dictionary.whyChooseUs;

  const featureItems = [
    {
      id: "localExpertise",
      title: "Local expertise",
      description: "Discover the Red Sea with guides who understand its complexities.",
      icon: LuMapPin,
    },
    {
      id: "safetyFirst",
      title: "Safety first",
      description: "Clear briefings and attention to equipment and dive planning.",
      icon: LuShield,
    },
    {
      id: "personalApproach",
      title: "Personal approach",
      description: "Experiences matched to comfort and skill level.",
      icon: LuUsers,
    },
    {
      id: "respectForSea",
      title: "Respect for the sea",
      description: "Responsible encounters with reefs and marine life.",
      icon: LuHeart,
    },
  ];

  return (
    <section
      id="why"
      className="relative w-full overflow-hidden py-12 sm:py-16 lg:py-[100px]"
      style={{
        background: "linear-gradient(135deg, #e0f6fa, #f4fbfc)",
      }}
    >
      <div className="mx-auto w-[calc(100%-32px)] max-w-[1240px] sm:w-[calc(100%-48px)] lg:w-[calc(100%-112px)]">
        <div className="grid grid-cols-1 items-center gap-12 sm:gap-16 lg:grid-cols-2 lg:gap-[85px]">
          
          {/* Left Column: Image */}
          <motion.div
            initial={shouldReduce ? undefined : { opacity: 0, x: -20 }}
            whileInView={shouldReduce ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: BRAND_EASE }}
            className="relative mx-auto h-[420px] w-full max-w-[330px] pr-4 pb-[18px] pt-2 sm:h-[480px] sm:max-w-[400px] sm:pr-6 sm:pb-7 sm:pt-3 lg:mx-0 lg:h-[570px] lg:max-w-none lg:pr-[32px] lg:pb-[35px] lg:pt-[14px]"
          >
            {/* Dashed border container */}
            <div
              className="pointer-events-none absolute inset-[0_6px_8px_8px] rotate-[-5deg] border-2 border-dashed border-[#27a6b2] sm:inset-[0_3px_12px_18px]"
              style={{
                borderRadius: "46% 42% 35% 47%",
              }}
            />

            {/* Fish doodle decoration */}
            <div
              className="pointer-events-none absolute bottom-[-10px] left-[-6px] h-[100px] w-[100px] opacity-65 sm:bottom-0 sm:left-[-36px] sm:h-[160px] sm:w-[160px]"
              style={{ transform: "rotate(-12deg)" }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 115" className="w-full h-full text-[#27a6b2]">
                <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M 33 43 C 34 26 44 19 64 19 C 86 19 102 27 104 42 C 105 49 100 54 96 55 C 83 39 58 34 33 43 Z" strokeWidth="3.2" />
                  <path d="M 60 83 C 66 93 80 96 90 92 C 96 89 98 81 94 75 C 83 80 71 83 60 83 Z" strokeWidth="3" />
                  <path d="M 35 78 C 36 88 43 96 50 96 C 53 96 54 91 50 86 C 47 82 43 79 39 78 Z" strokeWidth="2.8" />
                  <path d="M 97 56 C 103 45 109 38 114 39 C 119 40 123 50 122 61 C 121 71 114 78 109 78 C 104 78 100 72 97 65 Z" strokeWidth="3" />
                  <path d="M 14 60 C 17 58 21 56 24 51 C 32 40 46 34 64 34 C 82 34 94 44 100 59 C 94 74 79 84 56 84 C 36 84 22 77 16 68 C 13 64 12 61 14 60 Z" strokeWidth="3.2" />
                  <path d="M 48 56 L 62 52 C 64 56 64 64 61 68 L 47 69 C 46 65 46 60 48 56 Z" strokeWidth="2.8" />
                </g>
                <path d="M 31 44 C 36 53 36 66 30 76" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                <circle cx="24.5" cy="59" r="2.6" fill="currentColor" />
                <g fill="none" stroke="currentColor" strokeLinecap="round">
                  <g strokeWidth="1.6">
                    <line x1="38" y1="36" x2="43" y2="26" />
                    <line x1="44" y1="35" x2="50" y2="23" />
                    <line x1="51" y1="34" x2="57" y2="21" />
                    <line x1="58" y1="34" x2="64" y2="20" />
                    <line x1="65" y1="35" x2="71" y2="21" />
                    <line x1="72" y1="36" x2="78" y2="22" />
                    <line x1="79" y1="38" x2="85" y2="24" />
                    <line x1="85" y1="41" x2="91" y2="28" />
                    <line x1="90" y1="45" x2="97" y2="33" />
                    <line x1="94" y1="49" x2="101" y2="39" />
                  </g>
                  <g strokeWidth="1.6">
                    <line x1="101" y1="56" x2="113" y2="45" />
                    <line x1="102" y1="59" x2="117" y2="52" />
                    <line x1="102" y1="62" x2="118" y2="60" />
                    <line x1="101" y1="65" x2="116" y2="68" />
                    <line x1="100" y1="67" x2="111" y2="73" />
                  </g>
                  <g strokeWidth="1.6">
                    <line x1="48" y1="60" x2="61" y2="57" />
                    <line x1="48" y1="63.5" x2="61" y2="61.5" />
                    <line x1="48" y1="66.5" x2="60" y2="65.5" />
                  </g>
                  <g strokeWidth="1.6">
                    <line x1="67" y1="83" x2="71" y2="90" />
                    <line x1="73" y1="82" x2="77" y2="91" />
                    <line x1="79" y1="81" x2="83" y2="91" />
                    <line x1="85" y1="79" x2="89" y2="89" />
                    <line x1="90" y1="77" x2="93" y2="85" />
                  </g>
                  <path d="M 41 81 C 43 86 46 90 49 92" strokeWidth="2" />
                </g>
              </svg>
            </div>

            {/* Main image */}
            <div
              className="relative w-full h-full overflow-hidden"
              style={{
                borderRadius: "46% 42% 35% 47%",
                transform: "rotate(-2deg)",
              }}
            >
              <Image
                src="/home/WhyChooseUs/diver-underwater.jpg"
                alt="Professional diver underwater"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-[15%_center] sm:scale-110 lg:scale-125"
                priority
              />
            </div>

            {/* Badge */}
            <motion.div
              initial={shouldReduce ? undefined : { opacity: 0, scale: 0.9 }}
              whileInView={shouldReduce ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3, ease: BRAND_EASE }}
              className="absolute right-0 bottom-4 z-[2] flex rotate-0 items-center gap-2.5 rounded-xl border-2 border-white bg-[#f1fafb] px-4 py-3 shadow-[0_8px_30px_rgba(22,75,74,0.1)] sm:right-2 sm:bottom-8 sm:rotate-[-3deg] sm:gap-[14px] sm:rounded-[12px] sm:px-[25px] sm:py-[19px]"
            >
              <svg className="w-[31px] h-[31px] text-[#08717a]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
              <div className="font-[family-name:var(--font-lato)] font-extrabold text-[14px] text-[#102c4c]">
                Explore with<br />confidence.
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Content */}
          <motion.div
            initial={shouldReduce ? undefined : { opacity: 0, x: 20 }}
            whileInView={shouldReduce ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: BRAND_EASE }}
          >
            {/* Section header */}
            <div className="mb-[42px]">
              <div className="flex items-center gap-[10px] mb-[15px]">
                <span className="inline-block w-[24px] h-[2px] bg-[#08717a]" />
                <span className="font-[family-name:var(--font-lato)] text-[12px] uppercase font-extrabold tracking-[0.15em] text-[#08717a]">
                  WHY CHOOSE US
                </span>
              </div>
              <h2 className="font-[family-name:var(--font-lato)] text-[35px] sm:text-[42px] lg:text-[49px] font-extrabold leading-[1.12] tracking-[-0.045em] text-[#102c4c]">
                Good dives.<br />
                Even better memories.
              </h2>
              <p className="font-[family-name:var(--font-lato)] text-[16px] sm:text-[17px] text-[#566c73] max-w-[650px] leading-[1.65] mt-[15px]">
                A thoughtful diving experience starts with the right people, the right equipment and respect for the sea.
              </p>
            </div>

            {/* Features grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-[32px] gap-x-[22px]">
              {featureItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={shouldReduce ? undefined : { opacity: 0, y: 16 }}
                  whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  whileHover={shouldReduce ? undefined : { x: 3 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.08,
                    ease: BRAND_EASE,
                  }}
                  className="grid grid-cols-[48px_1fr] gap-x-[13px] items-start"
                >
                  <div className="row-span-2 w-[44px] h-[44px] bg-white rounded-[13px] p-[9px] flex items-center justify-center">
                    <item.icon className="w-full h-full text-[#0a80a5]" strokeWidth={2} />
                  </div>
                  <h3 className="font-[family-name:var(--font-lato)] text-[19px] font-extrabold text-[#102c4c] leading-[1.12] tracking-[-0.045em]">
                    {item.title}
                  </h3>
                  <p className="font-[family-name:var(--font-lato)] text-[14px] text-[#566c73] leading-relaxed mt-[7px]">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}


