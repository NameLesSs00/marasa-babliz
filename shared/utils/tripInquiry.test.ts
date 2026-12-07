import { describe, expect, it } from "vitest";
import { buildTripWhatsAppMessage, buildTripWhatsAppUrl } from "./tripInquiry";

describe("trip WhatsApp inquiries", () => {
  it("includes the selected trip, date, guests, transfer, and services", () => {
    const url = buildTripWhatsAppUrl("201000000000", [
      {
        name: "Dolphin House",
        category: "Private",
        date: "2026-12-10",
        guests: { adults: 2, children: 1, infants: 0 },
        privateTransfer: "Private van",
        serviceNames: ["Snorkeling equipment", "Lunch"],
      },
    ]);

    const message = new URL(url).searchParams.get("text");
    expect(message).toContain("*Trip:* Dolphin House");
    expect(message).toContain("*Date:* 2026-12-10");
    expect(message).toContain("*Guests:* 2 adults, 1 children, 0 infants");
    expect(message).toContain("*Private transfer:* Private van");
    expect(message).toContain("*Extra services:* Snorkeling equipment, Lunch");
  });

  it("includes each itinerary item and its guest counts", () => {
    const message = buildTripWhatsAppMessage([
      { name: "Desert Safari", guests: { adults: 1, children: 0, infants: 0 } },
      { name: "Dolphin House", guests: { adults: 2, children: 1, infants: 0 } },
    ]);

    expect(message).toContain("*Trip 1:* Desert Safari");
    expect(message).toContain("*Trip 2:* Dolphin House");
  });

  it("prompts for guest and service details when contacted from a trip card", () => {
    const message = buildTripWhatsAppMessage([{ name: "Desert Safari" }]);

    expect(message).toContain(
      "*Guests:* Please advise the number of adults, children, and infants."
    );
    expect(message).toContain(
      "*Extra services:* Please advise which services you would like."
    );
  });

  it("does not create a WhatsApp URL without a number or itinerary", () => {
    expect(buildTripWhatsAppUrl("", [{ name: "Desert Safari" }])).toBe("");
    expect(buildTripWhatsAppUrl("201000000000", [])).toBe("");
  });
});
