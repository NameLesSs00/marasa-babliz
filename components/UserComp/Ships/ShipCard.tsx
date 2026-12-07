"use client";

import Link from "next/link";
import { FiArrowRight, FiCamera } from "react-icons/fi";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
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
  const detailsPath = buildShipDetailsPath(locale, ship.id, ship.name);

  return (
    <Link
      href={detailsPath}
      className={`group flex w-full ${
        "min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#d6eaf0] bg-white p-3.5 pb-6 font-[family-name:var(--font-lato)] shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#087ea5]/50 hover:shadow-lg sm:p-4 sm:pb-6"
      }`}
    >
      {/* Cover Image */}
      <div className="relative h-[235px] w-full overflow-hidden rounded-[16px] bg-[#e1f6fa]/40 sm:h-[250px]">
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
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102c4c]/30 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-40"
        />
        {images.length > 1 && (
          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#102c4c]/85 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs">
            <FiCamera className="h-3.5 w-3.5 text-[#e1f6fa]" aria-hidden="true" />
            <span>{images.length} photos</span>
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col px-2 pt-5">
        <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold leading-tight text-[#102c4c] transition-colors group-hover:text-[#087ea5] sm:text-[28px]">
          {ship.name}
        </h3>

        {ship.description && (
          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#4c6577]">
            {ship.description}
          </p>
        )}

        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between border-t border-slate-100 pt-4">
            <span className="text-sm font-bold text-[#087ea5] group-hover:underline">
              View vessel details
            </span>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#d6eaf0] bg-[#f7fcfd] text-[#087ea5] transition-colors duration-300 group-hover:border-[#087ea5] group-hover:bg-[#087ea5] group-hover:text-white">
              <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
