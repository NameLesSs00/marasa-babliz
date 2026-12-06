"use client";

import Link from "next/link";
import { FiArrowRight, FiCamera } from "react-icons/fi";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import { resolveIconComponent } from "@/shared/utils/iconRegistry";
import { buildShipDetailsPath } from "@/shared/utils/slugify";
import SafeImage from "@/shared/components/SafeImage";
import { ShipApiItem } from "@/models/ship";

interface ShipCardCopy {
  featuresHeading: string;
  viewPhoto: string;
  photoOf: string;
  noPhoto: string;
}

interface ShipCardProps {
  ship: ShipApiItem;
  locale: string;
  copy: ShipCardCopy;
  priority?: boolean;
}

export default function ShipCard({
  ship,
  locale,
  copy,
  priority = false,
}: ShipCardProps) {
  const images = [...(ship.images || [])].sort((a, b) => a.order - b.order);
  const coverImage = images[0];
  const facilities = [...(ship.facilities || [])].sort(
    (a, b) => a.order - b.order
  );
  const previewFacilities = facilities.slice(0, 4);
  const detailsPath = buildShipDetailsPath(locale, ship.id, ship.name);

  return (
    <Link
      href={detailsPath}
      className="group flex min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#d6e7ed] bg-white p-3.5 pb-6 shadow-[0_13px_35px_rgba(22,78,107,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#9cd5e5] hover:shadow-[0_20px_44px_rgba(8,125,165,0.12)] sm:p-4 sm:pb-6"
    >
      {/* Cover Image */}
      <div className="relative h-[235px] w-full overflow-hidden rounded-[16px] bg-[#e5f6fb] sm:h-[255px]">
        <SafeImage
          src={resolveApiImageUrl(coverImage?.imageUrl)}
          alt={coverImage ? ship.name : ""}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1279px) 50vw, 400px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          unoptimized
          placeholderLabel={copy.noPhoto}
          placeholderVariant="light"
          placeholderSize="md"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09395a]/30 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-40"
        />
        {images.length > 1 && (
          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#09395a]/85 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs">
            <FiCamera className="h-3.5 w-3.5 text-[#ffad3d]" aria-hidden="true" />
            <span>{images.length} photos</span>
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col px-2 pt-5">
        <h3 className="font-[family-name:var(--font-lato)] text-[22px] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#102c4c] transition-colors group-hover:text-[#087da5] sm:text-[24px]">
          {ship.name}
        </h3>

        {ship.description && (
          <p className="mt-2.5 line-clamp-3 font-[family-name:var(--font-lato)] text-[15px] leading-[1.6] text-[#4c6577]">
            {ship.description}
          </p>
        )}

        {previewFacilities.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {previewFacilities.map((facility) => {
              const Icon = resolveIconComponent(facility.icon);
              return (
                <span
                  key={facility.id}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#d6e7ed] bg-[#f4fbfc] px-3 py-1 text-xs font-semibold text-[#102c4c]"
                >
                  <Icon
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-[#087da5]"
                  />
                  <span className="truncate max-w-[160px]">{facility.name}</span>
                </span>
              );
            })}
            {facilities.length > 4 && (
              <span className="inline-flex items-center rounded-full bg-[#fff6e8] px-3 py-1 text-xs font-bold text-[#102c4c]">
                +{facilities.length - 4} more
              </span>
            )}
          </div>
        )}

        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between border-t border-[#e7f1f5] pt-4">
            <span className="font-[family-name:var(--font-lato)] text-[14px] font-bold text-[#087aa1] group-hover:underline sm:text-[15px]">
              View vessel details
            </span>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#c9e4ed] bg-[#f2fafd] text-[#087da5] transition-colors duration-300 group-hover:border-[#087da5] group-hover:bg-[#087da5] group-hover:text-white">
              <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
