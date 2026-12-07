"use client";

import React, { useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FiCalendar, FiArrowRight, FiMapPin, FiShield, FiAlertCircle } from "react-icons/fi";
import { TripApiItem } from "@/models/trip";
import { ServiceApiItem } from "@/models/service";
import { Dictionary } from "@/features/i18n/i18nConfig";
import { useCartStore } from "@/features/cart/useCartStore";
import { getWhatsAppDigits, useSiteSettings } from "@/features/settings/useSettings";
import SafeImage from "@/shared/components/SafeImage";
import { useMatchPrivateVehicleTransfersQuery } from "@/features/privateVehicles/usePrivateVehicleTransfers";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import TripDatePicker from "@/components/UserComp/Common/TripDatePicker";
import {
  isDateAvailableForTrip,
  getAvailableDaysText,
  getDayNameForDate,
} from "@/shared/utils/tripAvailability";
import { TripGuestStepper } from "./TripGuestStepper";
import TripOnContactNotice from "./TripOnContactNotice";
import TripPriceBreakdownRows from "./TripPriceBreakdownRows";
import TripSelectedServicesList from "./TripSelectedServicesList";
import { toast } from "sonner";
import { buildTripWhatsAppUrl } from "@/shared/utils/tripInquiry";
import { hasConfiguredGuestPrice } from "@/shared/utils/tripPricing";

interface TripBookingSidebarProps {
  trip: TripApiItem;
  leaveDate: string;
  onDateChange: (date: string) => void;
  noAdult: number;
  onAdultChange: (count: number) => void;
  noChild: number;
  onChildChange: (count: number) => void;
  noInf: number;
  onInfChange: (count: number) => void;
  selectedServices: ServiceApiItem[];
  onRemoveService: (serviceId: number) => void;
  locale: string;
  dict: Dictionary["tripDetails"];
}

export const TripBookingSidebar: React.FC<TripBookingSidebarProps> = ({
  trip,
  leaveDate,
  onDateChange,
  noAdult,
  onAdultChange,
  noChild,
  onChildChange,
  noInf,
  onInfChange,
  selectedServices,
  onRemoveService,
  locale,
  dict,
}) => {
  const router = useRouter();
  const addCustomConfiguredTrip = useCartStore((s) => s.addCustomConfiguredTrip);

  const isOnContact = (trip.adultPrice ?? 0) <= 0;
  const isPrivate = trip.categoryName?.trim().toLowerCase().includes("private");
  const adultPrice = trip.adultPrice ?? 0;
  const childPrice = trip.childPrice ?? 0;
  const infantPrice = trip.infPrice ?? 0;
  const childCount = hasConfiguredGuestPrice(childPrice) ? noChild : 0;
  const infantCount = hasConfiguredGuestPrice(infantPrice) ? noInf : 0;
  const totalPersons = Math.max(1, noAdult + childCount);

  const { data: matchedTransfers } = useMatchPrivateVehicleTransfersQuery(
    isPrivate ? trip.id : null,
    totalPersons
  );
  const privateTransfer = isPrivate && matchedTransfers?.[0] ? matchedTransfers[0] : null;
  const transferPrice = privateTransfer ? Number(privateTransfer.price || 0) : 0;

  const adultTotal = isOnContact ? 0 : noAdult * adultPrice;
  const childTotal = isOnContact ? 0 : childCount * childPrice;
  const infantTotal = isOnContact ? 0 : infantCount * infantPrice;

  const servicesTotal = useMemo(
    () => selectedServices.reduce((sum, s) => sum + (s.adultPrice ?? 0), 0),
    [selectedServices]
  );

  const grandTotal = adultTotal + childTotal + infantTotal + transferPrice + servicesTotal;

  const primaryImage =
    trip.images?.find((img) => img.isPrimary)?.imageUrl ||
    trip.images?.[0]?.imageUrl ||
    "";
  const imageSrc = primaryImage ? resolveApiImageUrl(primaryImage) : "";

  const settings = useSiteSettings();
  const whatsappDigits = getWhatsAppDigits(settings.whatsapp_number);

  const whatsappUrl = useMemo(() => {
    return buildTripWhatsAppUrl(whatsappDigits, [
      {
        name: trip.name,
        category: isPrivate ? "Private" : "Group",
        date: leaveDate || "Not chosen yet",
        guests: { adults: noAdult, children: childCount, infants: infantCount },
        privateTransfer:
          isPrivate && privateTransfer
            ? `${privateTransfer.vehicleName} (€${transferPrice.toFixed(2)})`
            : undefined,
        serviceNames: selectedServices.map((service) => service.name),
      },
    ]);
  }, [
    whatsappDigits,
    trip.name,
    isPrivate,
    leaveDate,
    noAdult,
    childCount,
    infantCount,
    privateTransfer,
    transferPrice,
    selectedServices,
  ]);

  const todayStr = useMemo(() => new Date().toISOString().split("T")[0], []);
  const isDateValid = isDateAvailableForTrip(leaveDate, trip.availableDays);
  const availableDaysText = getAvailableDaysText(trip.availableDays);
  const selectedDayName = getDayNameForDate(leaveDate);

  const handleBookNow = () => {
    if (isOnContact) {
      return toast.error(
        "Trips priced on contact must be quoted through the contact button."
      );
    }
    if (!leaveDate) {
      toast.error(dict.selectDatePrompt || "Please select a travel date before booking.");
      return;
    }
    if (!isDateValid) {
      toast.error(`"${trip.name}" is not operating on ${selectedDayName}. Available days: ${availableDaysText}`);
      return;
    }
    if (noAdult < 1) {
      toast.error(dict.minOneAdult || "At least one adult is required.");
      return;
    }

    addCustomConfiguredTrip({
      trip,
      leaveDate,
      noAdult,
      noChild: childCount,
      noInf: infantCount,
      serviceIds: selectedServices.map((s) => s.id),
      selectedServices: selectedServices.map((s) => ({
        id: s.id,
        name: s.name,
        adultPrice: s.adultPrice,
        childPrice: s.childPrice,
        infPrice: s.infPrice,
      })),
      transferPrice: isPrivate ? transferPrice : undefined,
      transferVehicleName: isPrivate ? privateTransfer?.vehicleName : undefined,
    });

    toast.success(dict.bookingAddedSuccess || "Trip added to your booking!");
    router.push(`/${locale}/cart`);
  };

  return (
    <div className="sticky top-24 bg-white rounded-[24px] p-6 sm:p-7 border border-[#e1f6fa]/35 shadow-xl space-y-5 font-[family-name:var(--font-lato)]">
      {/* Header */}
      <div className="flex items-center gap-3.5 pb-4 border-b border-gray-100">
        <div className="relative w-16 h-16 rounded-2xl overflow-hidden shrink-0 border border-[#e1f6fa]/30">
          <SafeImage
            src={imageSrc}
            alt={trip.name || "Trip"}
            fill
            sizes="64px"
            className="object-cover"
            placeholderSize="xs"
          />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-bold text-[#102c4c] truncate">
            {trip.name}
          </h2>
          {(trip.destinationInfo?.name || trip.destination) && (
            <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5 truncate">
              <FiMapPin className="text-[#087ea5] shrink-0" />
              <span>{trip.destinationInfo?.name || trip.destination}</span>
            </div>
          )}
        </div>
      </div>

      {/* Date Picker */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#102c4c]">
          <span className="flex items-center gap-1.5">
            <FiCalendar className="text-[#087ea5]" />
            {dict.selectDate}
          </span>
          <span className="rounded-full bg-[#e1f6fa]/60 px-2.5 py-0.5 text-[11px] font-semibold text-[#087ea5]">
            {availableDaysText === "Daily"
              ? dict.availableDaily
              : availableDaysText
                  .split(",")
                  .map((d) => d.trim().slice(0, 3))
                  .join(" · ")}
          </span>
        </div>
        <TripDatePicker
          value={leaveDate}
          onChange={onDateChange}
          availableDays={trip.availableDays}
          minDate={todayStr}
        />
        {!isDateValid && (
          <div className="flex items-start gap-1.5 p-2 rounded-xl bg-amber-50 border border-amber-300 text-[11px] text-amber-900 leading-snug">
            <FiAlertCircle className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
            <span>
              Not operating on {selectedDayName}. Operating days: <strong>{availableDaysText}</strong>.
            </span>
          </div>
        )}
      </div>

      {/* Guests Stepper */}
      <TripGuestStepper
        noAdult={noAdult}
        onAdultChange={onAdultChange}
        adultPrice={adultPrice}
        noChild={childCount}
        onChildChange={onChildChange}
        childPrice={childPrice}
        noInf={infantCount}
        onInfChange={onInfChange}
        infantPrice={infantPrice}
        dict={dict}
      />

      <TripSelectedServicesList
        services={selectedServices}
        onRemoveService={onRemoveService}
        dict={dict}
      />

      {/* Pricing Breakdown Summary */}
      <TripPriceBreakdownRows
        isOnContact={isOnContact}
        noAdult={noAdult}
        adultTotal={adultTotal}
        noChild={childCount}
        childTotal={childTotal}
        noInf={infantCount}
        infantTotal={infantTotal}
        isPrivate={isPrivate}
        transferPrice={transferPrice}
        vehicleName={privateTransfer?.vehicleName}
        servicesTotal={servicesTotal}
        discountAmount={0}
        dict={dict}
      />

      {/* Grand Total */}
      <div className="pt-3 border-t border-gray-100 flex items-baseline justify-between">
        <div>
          <span className="text-xs text-slate-500 block">{dict.totalPrice}</span>
          <span className="font-[family-name:var(--font-cormorant)] text-3xl font-bold text-[#102c4c]">
            {isOnContact ? (
              <>
                {servicesTotal + transferPrice > 0
                  ? `€${(servicesTotal + transferPrice).toFixed(2)} + `
                  : ""}
                {dict.priceOnContact || "Price available on contact"}
              </>
            ) : (
              <>{grandTotal.toFixed(0)}&nbsp;&euro;</>
            )}
          </span>
        </div>
        <span className="text-xs text-slate-500 font-medium">/ {dict.trip}</span>
      </div>

      {isOnContact ? (
        <TripOnContactNotice
          whatsappUrl={whatsappUrl}
          fallbackHref={`/${locale}/get-in-touch`}
          dict={dict}
        />
      ) : (
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleBookNow}
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#e1f6fa] to-[#c2e8ee] text-[#102c4c] font-bold text-sm tracking-wide shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>{dict.proceedToBook}</span>
          <FiArrowRight className="text-base" />
        </motion.button>
      )}

      {!isOnContact && (
        <div className="flex items-start gap-2.5 pt-1 text-xs text-slate-500 leading-relaxed">
          <FiShield className="text-[#087ea5] text-base shrink-0 mt-0.5" />
          <span>{dict.freeCancellationNotice}</span>
        </div>
      )}
    </div>
  );
};

export default TripBookingSidebar;
