"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { DestinationApiItem } from "@/models/destination";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import SafeImage from "@/shared/components/SafeImage";

const EASE = [0.22, 1, 0.36, 1] as const;

interface DestinationCardProps {
  destination: DestinationApiItem;
  index?: number;
}

export default function DestinationCard({
  destination,
  index = 0,
}: DestinationCardProps) {
  const { locale, dictionary: dict } = useLocale();
  const reduced = useReducedMotion();

  const imageSrc = destination.imageUrl
    ? resolveApiImageUrl(destination.imageUrl)
    : "";

  const tripsCount = Number.isFinite(destination.tripsCount)
    ? destination.tripsCount
    : undefined;

  const cardVariants = {
    initial: { opacity: 0, y: reduced ? 0 : 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: {
      duration: reduced ? 0.1 : 0.7,
      delay: reduced ? 0 : Math.min(index * 0.06, 0.24),
      ease: EASE,
    },
  };

  const tripsLabel =
    tripsCount === 1
      ? dict.destinations.card.trip
      : dict.destinations.card.trips;

  return (
    <motion.div {...cardVariants}>
      <Link
        href={`/${locale}/trips?dest=${destination.id}`}
        className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[24px] bg-[#09395a] text-white shadow-[0_12px_36px_rgba(7,51,62,0.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(7,51,62,0.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087ea5]"
      >
        <SafeImage
          src={imageSrc}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          placeholderVariant="dark"
          placeholderClassName="bg-[#102c4c]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#062b42]/95 via-[#062b42]/10 to-transparent"
        />

        {destination.isFeatured && (
          <span className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 rounded-full border border-white/35 bg-[#09395a]/75 px-3 py-1.5 font-[family-name:var(--font-lato)] text-[11px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#e1f6fa]"
            />
            {dict.destinations.card.featured}
          </span>
        )}

        <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-5 sm:p-6">
          <div className="min-w-0">
            <h2 className="font-[family-name:var(--font-lato)] text-[26px] font-extrabold leading-tight tracking-[-0.035em] text-white transition-colors group-hover:text-[#e1f6fa] sm:text-[30px]">
              {destination.name}
            </h2>
            {tripsCount !== undefined && (
              <p className="mt-1 font-[family-name:var(--font-lato)] text-sm text-white/85">
                {tripsCount} {tripsLabel}
              </p>
            )}
          </div>

          <span
            aria-hidden="true"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/70 bg-white/10 text-white backdrop-blur-sm transition duration-300 group-hover:border-[#e1f6fa] group-hover:bg-[#e1f6fa] group-hover:text-[#09395a] sm:h-12 sm:w-12"
          >
            <FiArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
