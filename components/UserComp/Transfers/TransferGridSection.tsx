"use client";

import { TRANSFER_VEHICLES } from "./transfersData";
import TransferCard from "./TransferCard";

export default function TransferGridSection() {
  const handleInquiryService = () => {
    const el = document.getElementById("inquiry");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="inquiry" className="w-full bg-[#f1fafb] py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <span className="block font-[family-name:var(--font-lato)] text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#087ea5] mb-2 sm:mb-3">
              Transfers
            </span>
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl lg:text-[50px] font-bold text-[#102c4c] tracking-wide leading-tight mb-2 sm:mb-3">
              Comfortable Airport &amp; Private Transfers
            </h2>
            <p className="font-[family-name:var(--font-lato)] text-sm sm:text-base text-[#102c4c] font-normal max-w-xl">
              Arrive relaxed. Licensed drivers, modern air-conditioned vehicles
              and fixed prices from airport pickups to inter-city rides.
            </p>
          </div>

          <button
            type="button"
            onClick={handleInquiryService}
            className="self-start sm:self-auto border border-[#102c4c] text-[#102c4c] hover:bg-[#102c4c] hover:text-[#f1fafb] rounded-full px-7 py-3 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer group"
          >
            Inquiry Service
          </button>
        </div>

        {/* Transfer Cards Grid: 3 cols desktop, 2 cols tablet, 1 col mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {TRANSFER_VEHICLES.map((vehicle) => (
            <TransferCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </div>
    </section>
  );
}
