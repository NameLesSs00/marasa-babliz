"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { toast } from "sonner";
import { TripApiItem } from "@/models/trip";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import { buildTripDetailsPath } from "@/shared/utils/slugify";
import { useCartStore } from "@/features/cart/useCartStore";
import TripRatingBadge from "./TripRatingBadge";
import SafeImage from "@/shared/components/SafeImage";
import { getWhatsAppDigits, useSiteSettings } from "@/features/settings/useSettings";
import { buildTripWhatsAppUrl } from "@/shared/utils/tripInquiry";

interface TripCardProps {
  trip: TripApiItem;
  index?: number;
}

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function TripCard({ trip, index = 0 }: TripCardProps) {
  const { locale, dictionary } = useLocale();
  const t = dictionary.tripsPage?.card || {
    perPerson: "EUR / person",
    bookNow: "Book Now",
    addToCart: "Add to Cart",
    addedToCart: '"{title}" added to cart.',
    viewCart: "View Cart",
    categoryPrivate: "Private",
    categoryGroup: "Group",
  };

  const router = useRouter();
  const shouldReduce = useReducedMotion();
  const addTrip = useCartStore((state) => state.addTrip);
  const settings = useSiteSettings();

  const primaryImageRaw =
    trip.images?.find((img) => img.isPrimary)?.imageUrl ||
    trip.images?.[0]?.imageUrl ||
    "";

  const imageUrl = resolveApiImageUrl(primaryImageRaw);

  const destinationName =
    trip.destination || trip.destinationInfo?.name || "Marsa Alam, Egypt";

  const tripTypeName = trip.tripTypeName?.trim();
  const hideTripTypeLabel =
    !tripTypeName ||
    ["normal", "group", "groups"].includes(tripTypeName.toLowerCase());

  const rawCat = trip.categoryName?.trim().toLowerCase() || "";
  const categoryLabel = rawCat.includes("private")
    ? t.categoryPrivate
    : t.categoryGroup;

  const isPriceOnContact = Number(trip.adultPrice) <= 0;
  const whatsappDigits = getWhatsAppDigits(settings.whatsapp_number);
  const inquiryUrl = buildTripWhatsAppUrl(whatsappDigits, [
    { name: trip.name, category: categoryLabel },
  ]);

  const detailsPath = buildTripDetailsPath(locale, trip.id, trip.name);

  const handleCardClick = (e: React.MouseEvent) => {
    // Navigate unless clicking an action button directly
    const target = e.target as HTMLElement;
    if (target.closest("button") || target.closest("a")) return;
    router.push(detailsPath);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (isPriceOnContact) return;
    addTrip(trip);
    const toastMessage = t.addedToCart.replace("{title}", trip.name);
    toast.success(toastMessage, {
      action: {
        label: t.viewCart,
        onClick: () => router.push(`/${locale}/cart`),
      },
    });
  };

  return (
    <motion.div
      initial={shouldReduce ? undefined : { opacity: 0, y: 24 }}
      whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: shouldReduce ? 0.15 : 0.45,
        delay: shouldReduce ? 0 : (index % 6) * 0.08,
        ease: BRAND_EASE,
      }}
      whileHover={shouldReduce ? undefined : { y: -6 }}
      onClick={handleCardClick}
      className="group bg-white rounded-[28px] overflow-hidden shadow-[0px_12px_32px_0px_#102c4c1A] flex flex-col justify-between transition-shadow duration-300 hover:shadow-2xl cursor-pointer"
    >
      <div>
        {/* Clickable Image & Trip Type Ribbon */}
        <Link href={detailsPath} className="block relative w-full h-40 sm:h-44 lg:h-48 overflow-hidden bg-slate-100">
          {!hideTripTypeLabel && (
            <span className="absolute top-4 left-4 z-10 px-4 py-1.5 rounded-full bg-[#102c4c]/95 text-white text-xs font-semibold backdrop-blur-xs shadow-xs">
              {tripTypeName}
            </span>
          )}

          <SafeImage
            src={imageUrl}
            alt={trip.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
          />
        </Link>

        {/* Card Information */}
        <div className="p-4 sm:p-5 space-y-2.5">
          {/* Location & Category Row */}
          <div className="flex items-center justify-between gap-2 font-[family-name:var(--font-lato)]">
            <span className="flex items-center gap-1.5 text-[#1692a4] font-bold text-[14px] leading-none shrink-0">
              <FaMapMarkerAlt className="w-3.5 h-3.5 text-[#1692a4] shrink-0" />
              <span className="truncate max-w-[150px]">{destinationName}</span>
            </span>

            {categoryLabel === t.categoryPrivate && (
              <span className="text-[#102c4c] font-semibold text-xs sm:text-sm shrink-0">
                {categoryLabel}
              </span>
            )}
          </div>

          {/* Trip Title */}
          <Link
            href={detailsPath}
            className="block group-hover:text-[#1692a4] transition-colors"
          >
            <h3 className="font-[family-name:var(--font-cormorant)] text-xl lg:text-2xl font-bold text-[#102c4c] leading-7 line-clamp-2 min-h-[56px]">
              {trip.name}
            </h3>
          </Link>

          {trip.description?.trim() && (
            <p className="line-clamp-2 min-h-[36px] text-[13px] leading-[18px] text-[#4c6577]">
              {trip.description.trim()}
            </p>
          )}

          {/* Price & Reviews Row */}
          <div className="flex items-center justify-between gap-2 pt-1 font-[family-name:var(--font-lato)]">
            {isPriceOnContact ? (
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#e1f6fa]/15 text-[#102c4c] font-bold text-xs sm:text-[13px] border border-[#e1f6fa]/30">
                {t.priceOnContact || "Price available on contact"}
              </span>
            ) : (
              <div className="flex items-baseline gap-1 sm:gap-1.5 whitespace-nowrap shrink-0">
                <span className="font-bold text-xl sm:text-2xl text-[#102c4c] whitespace-nowrap">
                  {Number(trip.adultPrice).toFixed(2)}&nbsp;&euro;
                </span>
                <span className="text-xs text-[#4c6577] whitespace-nowrap">{t.perPerson}</span>
              </div>
            )}

            <TripRatingBadge tripId={trip.id} />
          </div>
        </div>
      </div>

      {/* Action Buttons Row */}
      <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-1 grid grid-cols-2 gap-2 sm:gap-3 font-[family-name:var(--font-lato)]">
        {isPriceOnContact ? (
          <>
            {whatsappDigits ? (
              <a
                href={inquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 sm:py-3.5 px-2.5 sm:px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center text-center shadow-xs whitespace-nowrap"
              >
                Contact Us
              </a>
            ) : (
              <Link
                href={detailsPath}
                className="w-full py-3 sm:py-3.5 px-2.5 sm:px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center text-center shadow-xs whitespace-nowrap"
              >
                Contact Us
              </Link>
            )}
            <Link
              href={detailsPath}
              className="w-full py-3 sm:py-3.5 px-2.5 sm:px-4 rounded-xl border border-[#102c4c] hover:bg-[#102c4c]/5 text-[#102c4c] text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center text-center whitespace-nowrap"
            >
              View Details
            </Link>
          </>
        ) : (
          <>
            <Link
              href={detailsPath}
              className="w-full py-3 sm:py-3.5 px-2.5 sm:px-4 rounded-xl bg-[#102c4c] hover:bg-[#0c5675] text-white text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center text-center shadow-xs cursor-pointer whitespace-nowrap"
            >
              {t.bookNow}
            </Link>

            <button
              type="button"
              onClick={handleAddToCart}
              className="w-full py-3 sm:py-3.5 px-2 sm:px-3 rounded-xl border border-[#102c4c] hover:bg-[#102c4c]/5 text-[#102c4c] text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-1.5 sm:gap-2 text-center cursor-pointer whitespace-nowrap"
            >
              <FiShoppingCart className="w-3.5 sm:w-4 h-3.5 sm:h-4 shrink-0" />
              <span>{t.addToCart}</span>
            </button>
          </>
        )}
      </div>
    </motion.div>
  );
}
