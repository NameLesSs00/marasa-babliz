"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { TripTypeItem } from "@/models/tripType";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import SafeImage from "@/shared/components/SafeImage";

interface HomeCategoryCardProps {
  type: TripTypeItem;
  locale: string;
  exploreLabel: string;
  layout?: "carousel" | "grid";
  onCardClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export default function HomeCategoryCard({
  type,
  locale,
  exploreLabel,
  layout = "carousel",
  onCardClick,
}: HomeCategoryCardProps) {
  const imageSrc = resolveApiImageUrl(type.imageUrl);
  const isGrid = layout === "grid";

  return (
    <Link
      href={`/${locale}/trips?type=${type.id}`}
      draggable={false}
      onDragStart={(e) => e.preventDefault()}
      onClick={onCardClick}
      className={`group flex ${
        isGrid ? "w-full" : "w-[280px] sm:w-[330px] lg:w-[365px]"
      } shrink-0 select-none flex-col overflow-hidden rounded-[24px] border border-[#d6e7ed] bg-white p-3.5 pb-6 shadow-[0_13px_35px_rgba(22,78,107,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#9cd5e5] hover:shadow-[0_20px_44px_rgba(8,125,165,0.12)] sm:p-4 sm:pb-6`}
    >
      <div className="relative h-[230px] w-full overflow-hidden rounded-[16px] bg-[#e5f6fb] sm:h-[255px]">
        <SafeImage
          src={imageSrc}
          alt={type.name}
          fill
          draggable={false}
          sizes={
            isGrid
              ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              : "(max-width: 640px) 280px, (max-width: 1024px) 330px, 365px"
          }
          className="pointer-events-none select-none object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09395a]/25 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-40"
        />
      </div>

      <div className="flex flex-1 flex-col px-2 pt-5">
        <h3 className="font-[family-name:var(--font-lato)] text-[22px] font-extrabold leading-[1.15] tracking-[-0.03em] text-[#102c4c] transition-colors group-hover:text-[#087ea5] sm:text-[24px]">
          {type.name}
        </h3>

        <div className="mt-5 flex items-center justify-between border-t border-[#e7f1f5] pt-4">
          <span className="font-[family-name:var(--font-lato)] text-[14px] font-bold text-[#087aa1] group-hover:underline sm:text-[15px]">
            {exploreLabel} {type.name}
          </span>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#c9e4ed] bg-[#f2fafd] text-[#087ea5] transition-colors duration-300 group-hover:border-[#087ea5] group-hover:bg-[#087ea5] group-hover:text-white">
            <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
