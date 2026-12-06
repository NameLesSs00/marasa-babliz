"use client";

import Image from "next/image";
import Link from "next/link";
import { LuWaves } from "react-icons/lu";

export default function AdminBrandingPanel() {
  return (
    <section className="relative w-full lg:w-1/2 xl:w-[52%] min-h-[380px] sm:min-h-[460px] lg:min-h-screen flex flex-col justify-between p-6 sm:p-10 lg:p-16 overflow-hidden bg-[#102c4c]">
      {/* Background Visual Photograph */}
      <Image
        src="/home/WhyChooseUs/diver-underwater.jpg"
        alt="Diver swimming alongside a sea turtle on a Red Sea reef"
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 55vw"
        className="object-cover object-[30%_center] lg:object-[25%_center]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-t from-[#102c4c]/95 via-[#102c4c]/45 to-[#102c4c]/10"
      />

      {/* Top Floating Circular Logo Emblem */}
      <div className="relative z-10 flex justify-center lg:justify-start">
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-3 rounded-full border border-white/30 bg-[#102c4c]/45 px-4 py-3 text-white shadow-lg backdrop-blur-md transition hover:bg-[#102c4c]/65"
          aria-label="Marsa Babliz home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e1f6fa] text-[#102c4c]">
            <LuWaves className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-[family-name:var(--font-heading)] text-xl font-bold leading-none sm:text-2xl">
            Marsa Babliz
          </span>
        </Link>
      </div>

      {/* Bottom Typography Area */}
      <div className="relative z-10 mt-auto pt-8">
        <span className="mb-2 block font-[family-name:var(--font-lato)] text-xs font-bold uppercase tracking-[0.25em] text-[#e1f6fa] sm:mb-3">
          Marsa Babliz Admin
        </span>

        <h1 className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.15] mb-3 sm:mb-4 max-w-xl">
          Every Red Sea journey, in one place.
        </h1>

        <p className="font-[family-name:var(--font-lato)] text-xs sm:text-sm lg:text-base text-white/85 leading-relaxed max-w-md">
          Manage trips, bookings, experiences, and guest stories from one calm
          workspace.
        </p>
      </div>
    </section>
  );
}
