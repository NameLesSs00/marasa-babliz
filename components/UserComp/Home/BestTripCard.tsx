"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiArrowRight,
  FiMapPin,
  FiShoppingCart,
} from "react-icons/fi";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { TripApiItem } from "@/models/trip";
import { useCartStore } from "@/features/cart/useCartStore";
import { buildTripDetailsPath } from "@/shared/utils/slugify";
import SafeImage from "@/shared/components/SafeImage";
import { getWhatsAppDigits, useSiteSettings } from "@/features/settings/useSettings";
import { buildTripWhatsAppUrl } from "@/shared/utils/tripInquiry";

const EASING = [0.22, 1, 0.36, 1] as const;

export interface BestTripItemData {
  id: number;
  name: string;
  description?: string;
  location: string;
  adultPrice: number;
  currencyName: string;
  categoryName?: string;
  tripTypeName?: string;
  imageUrl: string | null;
  durationValue?: number;
  durationTypeName?: string;
  markerID: string;
}

interface BestTripCardProps {
  trip: BestTripItemData;
  rawTrip?: TripApiItem;
  index: number;
  locale: string;
  dict: {
    homePage: {
      bestTrips: {
        fromPerson?: string;
        bookNow?: string;
        addToCart?: string;
        priceOnContact?: string;
        noImage?: string;
      };
    };
  };
  shouldReduceMotion: boolean | null;
}

export default function BestTripCard({
  trip,
  rawTrip,
  index,
  locale,
  dict,
  shouldReduceMotion,
}: BestTripCardProps) {
  const t = dict.homePage.bestTrips;
  const router = useRouter();
  const addTrip = useCartStore((state) => state.addTrip);
  const settings = useSiteSettings();
  const detailsPath = buildTripDetailsPath(locale, trip.id, trip.name);
  const isPriceOnContact = Number(trip.adultPrice) <= 0;
  const whatsappDigits = getWhatsAppDigits(settings.whatsapp_number);
  const inquiryUrl = buildTripWhatsAppUrl(whatsappDigits, [
    { name: trip.name, category: trip.categoryName || trip.tripTypeName },
  ]);

  const badgeLabel = [trip.tripTypeName, trip.categoryName].find((label) => {
    const normalizedLabel = label?.trim().toLowerCase();
    return (
      normalizedLabel &&
      !["normal", "group", "groups"].includes(normalizedLabel)
    );
  })?.trim();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (isPriceOnContact) return;
    if (rawTrip) {
      addTrip(rawTrip);
      toast.success(`"${trip.name}" added to cart.`, {
        action: {
          label: "View Cart",
          onClick: () => router.push(`/${locale}/cart`),
        },
      });
    } else {
      router.push(detailsPath);
    }
  };

  return (
    <motion.article
      className="group flex h-full w-full flex-col overflow-hidden rounded-[22px] border border-[#dbe8ed] bg-white shadow-[0_10px_25px_rgba(21,63,96,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b5d5e0] hover:shadow-[0_18px_38px_rgba(21,63,96,0.11)]"
      initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.45,
        delay: index * 0.08,
        ease: EASING,
      }}
    >
      {/* Photo & Tag */}
      <Link
        href={detailsPath}
        className="relative block h-[185px] w-full shrink-0 overflow-hidden bg-[#e5f6fb] sm:h-[200px]"
      >
        {badgeLabel && (
          <span className="absolute top-4 left-4 z-10 rounded-full bg-[#dff7fc]/95 px-4 py-2 font-[family-name:var(--font-lato)] text-[13px] font-bold tracking-tight text-[#07506e] shadow-sm backdrop-blur-xs sm:text-sm">
            {badgeLabel}
          </span>
        )}

        <SafeImage
          src={trip.imageUrl}
          alt={trip.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
          placeholderLabel={t.noImage || "No Image"}
        />
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-2 flex items-center gap-1.5 font-[family-name:var(--font-lato)] text-[13px] font-medium text-[#58717a]">
          <FiMapPin className="h-4 w-4 shrink-0 text-[#087ea5]" />
          <span className="line-clamp-1">{trip.location}</span>
          {trip.durationValue && trip.durationTypeName && (
            <span className="ml-2 px-2 py-0.5 rounded-full border border-[#dbe8ed] text-[11px] font-medium text-[#087ea5]">
              {trip.durationValue} {trip.durationTypeName}
            </span>
          )}
        </div>

        <Link href={detailsPath} className="block">
          <h3 className="line-clamp-2 font-[family-name:var(--font-lato)] text-[22px] font-bold leading-[1.15] tracking-[-0.03em] text-[#102c4c] transition-colors group-hover:text-[#087ea5] sm:text-[25px]">
            {trip.name}
          </h3>
        </Link>

        {trip.description && (
          <p className="mt-2.5 mb-4 line-clamp-2 font-[family-name:var(--font-lato)] text-[14.5px] leading-[1.55] text-[#4c6577]">
            {trip.description}
          </p>
        )}

        {/* Price & Actions Bar */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#dbe8ed] pt-4">
          <div>
            {isPriceOnContact ? (
              <span className="inline-flex items-center rounded-full bg-[#f1fafb] px-3 py-1 font-[family-name:var(--font-lato)] text-xs font-bold text-[#102c4c]">
                {t.priceOnContact || "Price available on contact"}
              </span>
            ) : (
              <>
                <small className="block font-[family-name:var(--font-lato)] text-xs text-[#4c6577]">
                  {t.fromPerson || "From / person"}
                </small>
                <strong className="font-[family-name:var(--font-lato)] text-[26px] font-extrabold leading-[1.05] tracking-[-0.04em] text-[#0c638b] sm:text-[29px]">
                  {trip.adultPrice} {trip.currencyName || "€"}
                </strong>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            {isPriceOnContact ? (
              <>
                {whatsappDigits ? (
                  <a
                    href={inquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#25D366] px-4 py-2.5 font-[family-name:var(--font-lato)] text-sm font-bold whitespace-nowrap text-white transition hover:brightness-95"
                  >
                    Contact Us
                  </a>
                ) : (
                  <Link
                    href={detailsPath}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#25D366] px-4 py-2.5 font-[family-name:var(--font-lato)] text-sm font-bold whitespace-nowrap text-white transition hover:brightness-95"
                  >
                    Contact Us
                  </Link>
                )}
                <Link
                  href={detailsPath}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#b5d5e0] px-4 py-2.5 font-[family-name:var(--font-lato)] text-sm font-bold whitespace-nowrap text-[#076b8b] transition hover:bg-[#e6f9fb]"
                >
                  View Details
                </Link>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleAddToCart}
                  aria-label={t.addToCart || "Add to Cart"}
                  title={t.addToCart || "Add to Cart"}
                  className="grid h-[46px] w-[46px] shrink-0 cursor-pointer place-items-center rounded-full border border-[#b5d5e0] bg-white text-[#076b8b] transition hover:border-[#087ea5] hover:bg-[#e6f9fb]"
                >
                  <FiShoppingCart className="h-4 w-4" />
                </button>

                <Link
                  href={detailsPath}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#e1f6fa] px-4 py-2.5 font-[family-name:var(--font-lato)] text-sm font-bold whitespace-nowrap text-[#102c4c] transition hover:brightness-95"
                >
                  <span>{t.bookNow || "Plan trip"}</span>
                  <FiArrowRight className="h-4 w-4" />
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
