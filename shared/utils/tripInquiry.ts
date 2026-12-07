export interface TripInquiryDetails {
  name: string;
  category?: string;
  date?: string;
  guests?: {
    adults: number;
    children: number;
    infants: number;
  };
  serviceNames?: readonly string[];
  privateTransfer?: string;
}

export function buildTripWhatsAppMessage(
  trips: readonly TripInquiryDetails[]
): string {
  const tripSections = trips.map((trip, index) => {
    const lines = [`*Trip${trips.length > 1 ? ` ${index + 1}` : ""}:* ${trip.name}`];

    if (trip.category) lines.push(`*Type:* ${trip.category}`);
    lines.push(`*Date:* ${trip.date || "Please advise"}`);
    if (trip.guests) {
      lines.push(
        `*Guests:* ${trip.guests.adults} adults, ${trip.guests.children} children, ${trip.guests.infants} infants`
      );
    } else {
      lines.push("*Guests:* Please advise the number of adults, children, and infants.");
    }
    if (trip.privateTransfer) {
      lines.push(`*Private transfer:* ${trip.privateTransfer}`);
    }
    if (trip.serviceNames) {
      lines.push(
        `*Extra services:* ${
          trip.serviceNames.length > 0 ? trip.serviceNames.join(", ") : "None selected"
        }`
      );
    } else {
      lines.push("*Extra services:* Please advise which services you would like.");
    }

    return lines.join("\n");
  });

  return [
    "Hello Egypt Travel Swiss!",
    "I would like to request full pricing and availability for:",
    "",
    tripSections.join("\n\n"),
    "",
    "Please confirm the full price and availability.",
  ].join("\n");
}

export function buildTripWhatsAppUrl(
  whatsappDigits: string,
  trips: readonly TripInquiryDetails[]
): string {
  if (!whatsappDigits || trips.length === 0) return "";

  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    buildTripWhatsAppMessage(trips)
  )}`;
}
