"use client";

import { motion } from "framer-motion";
import { FiMaximize2 } from "react-icons/fi";
import { GalleryImageItem } from "@/models/gallery";
import SafeImage from "@/shared/components/SafeImage";

const EASE = [0.22, 1, 0.36, 1] as const;

export interface GalleryPhoto extends GalleryImageItem {
  src: string;
}

interface GalleryPhotoCardProps {
  photo: GalleryPhoto;
  index: number;
  label: string;
  variant: "feature" | "wide" | "standard";
  caption: string;
  kicker?: string;
  className: string;
  sizes: string;
  onClick: () => void;
  shouldReduceMotion: boolean | null;
}

export default function GalleryPhotoCard({
  photo,
  index,
  label,
  variant,
  caption,
  kicker,
  className,
  sizes,
  onClick,
  shouldReduceMotion,
}: GalleryPhotoCardProps) {
  const photoNumber = String(index + 1).padStart(2, "0");
  const isFeature = variant === "feature";
  const imageHeight = variant === "feature"
    ? "h-[300px] min-[651px]:h-[380px] min-[951px]:h-[485px]"
    : variant === "wide" ? "h-[210px] min-[801px]:h-[244px]" : "h-[150px] min-[801px]:h-[182px]";
  const frameStyle = isFeature
    ? "rounded-lg p-[11px] pb-0 shadow-[0_18px_40px_#00172655]"
    : "rounded-[7px] p-2 pb-0 shadow-[0_10px_25px_#001b3d45]";

  return (
    <motion.figure
      initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: shouldReduceMotion ? 0.1 : 0.45,
        delay: shouldReduceMotion ? 0 : index * 0.07,
        ease: EASE,
      }}
      className={`group w-full bg-[#fffdf6] text-[#123953] ${frameStyle} ${className}`}
    >
      <button
        type="button"
        onClick={onClick}
        aria-label={`${label.replace("{{number}}", String(index + 1))}: ${caption}`}
        className={`relative block w-full overflow-hidden rounded-[3px] text-left outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#087da5] ${imageHeight}`}
      >
        <SafeImage
          src={photo.src}
          alt=""
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          placeholderVariant="dark"
          placeholderClassName="bg-[#082f42]"
        />
        <span className="absolute top-4 right-4 grid h-11 w-11 place-items-center rounded-full border border-white/45 bg-[#002737]/60 text-white transition group-hover:bg-white group-hover:text-[#07344f]">
          <FiMaximize2 aria-hidden="true" className="h-[18px] w-[18px]" />
        </span>
      </button>
      <figcaption
        className={
          isFeature
            ? "px-2 pt-[17px] pb-[23px]"
            : "mt-[9px] flex items-center gap-2 px-[3px] py-[10px] text-[13px] text-[#143d5c]"
        }
      >
        {isFeature ? (
          <>
            <p className="text-xs font-bold uppercase tracking-[0.13em] text-[#087da5]">
              {kicker}
            </p>
            <h3
              className="mt-[9px] text-[27px] font-extrabold leading-[1.12] tracking-[-0.045em] min-[801px]:text-[34px]"
              style={{ fontFamily: '"Segoe UI", Arial, sans-serif' }}
            >
              {caption}
            </h3>
          </>
        ) : (
          <>
            <span className="font-bold text-[#087da5]">{photoNumber}</span>
            <span>{caption}</span>
          </>
        )}
      </figcaption>
    </motion.figure>
  );
}
