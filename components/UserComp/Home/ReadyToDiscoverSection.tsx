"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";

export default function ReadyToDiscoverSection() {
  const { locale } = useLocale();

  return (
    <section className="relative isolate overflow-hidden bg-[#09395A] py-16 sm:py-20 lg:py-24">
      <Image
        src="/home/ready-to-discover/coral-reef.png"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-[#052A36]/75" />
      <div className="mx-auto flex w-[calc(100%_-_36px)] max-w-[1320px] flex-col gap-8 lg:w-[calc(100%_-_56px)] lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="font-[family-name:var(--font-lato)] text-xs font-bold uppercase tracking-[0.2em] text-[#FFAD3D]">
            Your next adventure
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-cormorant)] text-4xl font-bold leading-[0.95] text-white sm:text-5xl lg:text-6xl">
            Ready to discover a different world?
          </h2>
          <p className="mt-5 max-w-xl font-[family-name:var(--font-lato)] text-sm leading-relaxed text-white/85 sm:text-base">
            Choose your Egypt experience and start planning your next adventure.
          </p>
        </div>
        <Link
          href={`/${locale}/trips`}
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 self-start rounded-lg bg-[#FFAD3D] px-6 py-3 font-[family-name:var(--font-lato)] text-sm font-bold text-[#102C4C] transition hover:bg-[#F5C978] lg:self-auto"
        >
          <span>Find your trip</span>
          <FiArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
