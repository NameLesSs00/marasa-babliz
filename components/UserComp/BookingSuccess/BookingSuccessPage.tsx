"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useCartStore } from "@/features/cart/useCartStore";
import BookingSuccessHeader from "./BookingSuccessHeader";
import HotelBookingSuccessCard from "./HotelBookingSuccessCard";
import TripBookingSuccessCard from "./TripBookingSuccessCard";
import TransferBookingSuccessCard from "./TransferBookingSuccessCard";
import FlightBookingSuccessCard from "./FlightBookingSuccessCard";
import BookingNextStepsTimeline from "./BookingNextStepsTimeline";
import BookingSuccessActions from "./BookingSuccessActions";

interface BookingSuccessPageProps {
  locale: string;
}

export default function BookingSuccessPage({
  locale: _locale,
}: BookingSuccessPageProps) {
  const searchParams = useSearchParams();
  const clearCart = useCartStore((s) => s.clearCart);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    clearCart();
  }, [clearCart]);

  const type = (searchParams.get("type") || "trip").toLowerCase();
  const id = searchParams.get("id") || "";
  const name = searchParams.get("name") || "";

  // Hotel params
  const hotelName = searchParams.get("hotel") || undefined;
  const hotelLocation = searchParams.get("location") || undefined;
  const checkInDate = searchParams.get("checkIn") || undefined;
  const nightsCount = searchParams.get("nights") || 3;
  const roomsCount = searchParams.get("rooms") || 1;
  const adults = searchParams.get("adults") || 1;
  const children = searchParams.get("children") || 0;
  const infants = searchParams.get("infants") || 0;
  const ratePlanName = searchParams.get("plan") || undefined;

  // Trip params
  const tripTitle = searchParams.get("title") || undefined;
  const isPrivate = searchParams.get("isPrivate") === "true";
  const travelDate = searchParams.get("travelDate") || undefined;
  const travelersCount = searchParams.get("travelers") || 1;
  const pickupLocation = searchParams.get("pickup") || undefined;
  const tripsCount = searchParams.get("trips") || "1";
  const totalAmount = searchParams.get("total") || undefined;
  const onContact = searchParams.get("onContact") === "1";

  // Transfer / Flight params
  const fromLocation = searchParams.get("from") || "";
  const toLocation = searchParams.get("to") || "";
  const vehicleName = searchParams.get("vehicle") || "";
  const transferDate = searchParams.get("date") || "";
  const transferTime = searchParams.get("time") || "";
  const adultsCount = searchParams.get("adults") || "2";
  const childrenCount = searchParams.get("children") || "0";
  const passengers = searchParams.get("passengers") || "2";
  const price = searchParams.get("price") || "0";
  const currency = searchParams.get("currency") || "EUR";
  const bookingStatus = searchParams.get("status") || "Pending";
  const tripType = searchParams.get("tripType") || "OneWay";
  const customerPhone = searchParams.get("phone") || "";
  const customerEmail = searchParams.get("email") || "";
  const returnDate = searchParams.get("returnDate") || "";
  const returnTime = searchParams.get("returnTime") || "";
  const notes = searchParams.get("notes") || "";

  const bookingTitle = hotelName || tripTitle || vehicleName || "";

  return (
    <main className="min-h-screen bg-[#f7fcfd] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-[920px] space-y-8">
        <BookingSuccessHeader
          guestName={name}
          bookingType={type}
          bookingId={id}
        />

        {type === "hotel" && (
          <HotelBookingSuccessCard
            hotelName={hotelName}
            location={hotelLocation}
            checkInDate={checkInDate}
            nightsCount={nightsCount}
            roomsCount={roomsCount}
            adults={adults}
            children={children}
            infants={infants}
            ratePlanName={ratePlanName}
          />
        )}

        {type === "trip" && (
          <TripBookingSuccessCard
            tripTitle={tripTitle}
            isPrivate={isPrivate}
            travelDate={travelDate}
            travelersCount={travelersCount}
            pickupLocation={pickupLocation}
            tripsCount={tripsCount}
            totalAmount={totalAmount}
            onContact={onContact}
          />
        )}

        {type === "transfer" && (
          <TransferBookingSuccessCard
            id={id}
            fromLocation={fromLocation}
            toLocation={toLocation}
            vehicleName={vehicleName}
            tripType={tripType}
            tripDate={transferDate}
            tripTime={transferTime}
            adults={adultsCount}
            children={childrenCount}
            totalPersons={passengers}
            customerName={name}
            phoneNumber={customerPhone}
            email={customerEmail}
            price={price}
            currency={currency}
            status={bookingStatus}
            notes={notes}
            returnDate={returnDate}
            returnTime={returnTime}
          />
        )}

        {type === "flight" && (
          <FlightBookingSuccessCard
            id={id}
            departureAirport={fromLocation}
            arrivalAirport={toLocation}
            departureDate={transferDate}
            returnDate={returnDate}
            passengersCount={passengers}
          />
        )}

        <BookingNextStepsTimeline />
        <BookingSuccessActions bookingTitle={bookingTitle} />
      </div>
    </main>
  );
}
