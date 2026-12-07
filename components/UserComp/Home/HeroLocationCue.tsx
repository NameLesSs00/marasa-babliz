"use client";

import { FiMapPin } from "react-icons/fi";
import HeroCompassStamp from "./HeroCompassStamp";

interface HeroLocationCueProps {
  location: string;
  stampTop: string;
  stampBottom: string;
}

export default function HeroLocationCue({
  location,
  stampTop,
  stampBottom,
}: HeroLocationCueProps) {
  return (
    <>
      <div className="absolute right-0 bottom-[23px] left-0 flex items-center justify-between text-[13px] text-[#e4f1ef] sm:bottom-[32px]">
        <div className="flex items-center gap-2">
          <FiMapPin className="h-[18px] w-[18px] shrink-0" />
          <span>{location}</span>
        </div>
      </div>
      <HeroCompassStamp topLabel={stampTop} bottomLabel={stampBottom} />
    </>
  );
}
