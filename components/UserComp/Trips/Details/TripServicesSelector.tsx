"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FiCheck, FiImage, FiChevronDown, FiChevronUp } from "react-icons/fi";
import { ServiceApiItem } from "@/models/service";
import { Dictionary } from "@/features/i18n/i18nConfig";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import SafeImage from "@/shared/components/SafeImage";

interface TripServicesSelectorProps {
  services: ServiceApiItem[];
  selectedServiceIds: number[];
  onToggleService: (service: ServiceApiItem) => void;
  dict: Dictionary["tripDetails"];
}

export default function TripServicesSelector({  services = [],
  selectedServiceIds = [],
  onToggleService,
  dict,
}: TripServicesSelectorProps) {
  const [expandedServiceId, setExpandedServiceId] = useState<number | null>(null);
  const shouldReduce = useReducedMotion();

  if (!services || services.length === 0) return null;

  return (
    <div className="bg-white rounded-[24px] p-6 sm:p-8 border border-[#e1f6fa]/30 shadow-xs space-y-5 font-[family-name:var(--font-lato)]">
      {/* Section Header with Gold Accent Line */}
      <div>
        <div className="flex items-center gap-4">
          <h2 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl font-bold text-[#102c4c] whitespace-nowrap">
            {dict.selectYourServices}
          </h2>
          <span
            aria-hidden="true"
            className="flex-1 h-[1.5px] bg-[#e1f6fa]/60 rounded-full"
          />
        </div>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          {dict.enhanceTripSubtitle}
        </p>
      </div>

      {/* Services List */}
      <div className="space-y-3.5">
        {services.map((service) => {
          const hasValidAdultPrice = Number(service.adultPrice) > 0;
          const isSelected =
            hasValidAdultPrice && selectedServiceIds.includes(service.id);
          const isExpanded = expandedServiceId === service.id;
          const firstImg = service.images?.[0]?.imageUrl;
          const thumbSrc = resolveApiImageUrl(firstImg);
          const validImages = service.images && service.images.length > 0 ? service.images : [];

          return (
            <div
              key={service.id}
              aria-disabled={!hasValidAdultPrice}
              title={
                hasValidAdultPrice
                  ? undefined
                  : "This service cannot be selected because its adult price is not set."
              }
              className={`rounded-2xl border-2 transition-all overflow-hidden ${
                !hasValidAdultPrice
                  ? "border-gray-200 bg-gray-50 opacity-70 cursor-not-allowed"
                  : isSelected
                  ? "border-[#102c4c] bg-[#F8FAFB] shadow-xs"
                  : "border-[#e1f6fa]/40 bg-white hover:border-[#e1f6fa]"
              }`}
            >
              {/* Main Service Card Row */}
              <div
                onClick={() => {
                  if (hasValidAdultPrice) onToggleService(service);
                }}
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-4.5 ${
                  hasValidAdultPrice ? "cursor-pointer" : "cursor-not-allowed"
                }`}
              >
                <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 flex-1 min-w-0">
                  {/* Thumbnail & Gallery Toggle */}
                  <div className="flex flex-col items-center shrink-0">
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-slate-100 border border-gray-200">
                      <SafeImage
                        src={thumbSrc}
                        alt={service.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                        placeholderSize="xs"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedServiceId((prev) => (prev === service.id ? null : service.id));
                      }}
                      className="inline-flex items-center gap-1 text-[11px] text-[#102c4c] font-bold hover:underline mt-1.5 cursor-pointer"
                    >
                      <span>{isExpanded ? (dict.hideGallery || "Hide Gallery") : (dict.viewGallery || "View Gallery")}</span>
                      {isExpanded ? <FiChevronUp className="w-3 h-3" /> : <FiChevronDown className="w-3 h-3" />}
                    </button>
                  </div>

                  {/* Service Info */}
                  <div className="space-y-1 min-w-0 flex-1">
                    <h3 className="font-[family-name:var(--font-cormorant)] text-lg sm:text-xl font-bold text-[#102c4c] leading-snug">
                      {service.name}
                    </h3>
                    <p className={`text-xs text-gray-500 leading-relaxed ${isExpanded ? "" : "line-clamp-2"}`}>
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Price & Custom Checkbox */}
                <div className="flex items-center justify-end sm:justify-start gap-3.5 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                  <span className="font-extrabold text-lg sm:text-xl text-[#102c4c]">
                    {hasValidAdultPrice
                      ? `${Number(service.adultPrice).toFixed(0)} €`
                      : "Price unavailable"}
                  </span>

                  <div
                    className={`w-6 h-6 rounded-md border flex items-center justify-center transition-colors ${
                      isSelected
                        ? "bg-[#102c4c] border-[#102c4c] text-[#e1f6fa]"
                        : "border-gray-300 bg-white"
                    }`}
                  >
                    {isSelected && <FiCheck className="w-4 h-4 stroke-[3]" />}
                  </div>
                </div>
              </div>

              {/* Inline Gallery Under Description (No Popup) */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={shouldReduce ? undefined : { opacity: 0, height: 0 }}
                    animate={shouldReduce ? undefined : { opacity: 1, height: "auto" }}
                    exit={shouldReduce ? undefined : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="border-t border-gray-100 bg-[#f7fcfd]/60 px-4 py-3.5 sm:px-6 sm:py-4 overflow-hidden"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold text-[#102c4c]">
                        <span>{service.name} — Gallery</span>
                        <span className="text-[11px] text-gray-500 font-normal">
                          {validImages.length} {validImages.length === 1 ? "photo" : "photos"}
                        </span>
                      </div>

                      {validImages.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 pt-1">
                          {validImages.map((img, idx) => {
                            const gallerySrc = resolveApiImageUrl(img.imageUrl);
                            return (
                              <div
                                key={img.id || idx}
                                className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-white border border-[#e1f6fa]/30 shadow-2xs group"
                              >
                                <SafeImage
                                  src={gallerySrc}
                                  alt={`${service.name} ${idx + 1}`}
                                  fill
                                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                                  placeholderSize="sm"
                                />
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="py-5 px-4 rounded-xl bg-white border border-gray-200 text-center flex flex-col items-center justify-center gap-1.5 text-xs text-gray-500">
                          <FiImage className="w-6 h-6 text-gray-300" />
                          <span>{dict.noExtraImages || "No additional images available"}</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
