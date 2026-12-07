import { beforeEach, describe, expect, it, vi } from "vitest";
import { getTrips } from "@/clientApi/tripsApi";
import { TripApiItem } from "@/models/trip";
import { fetchAllPublicTrips } from "./usePublicTrips";

vi.mock("@/clientApi/tripsApi", () => ({
  getTrips: vi.fn(),
}));

const mockedGetTrips = vi.mocked(getTrips);

function makeTrip(id: number): TripApiItem {
  return {
    id,
    markerID: `trip-${id}`,
    destinationInfo: null,
    destination: null,
    name: `Trip ${id}`,
    description: "",
    timeFrom: null,
    durationValue: 1,
    durationTypeName: "Hours",
    adultPrice: 1,
    childPrice: 1,
    infPrice: 1,
    currencyName: "EUR",
    categoryName: "Normal",
    isActive: true,
    tripTypeName: "Group",
    createdBy: "",
    createdAt: "",
    highlights: [],
    includes: [],
    excludes: [],
    whatToBring: [],
    availableDays: [],
    images: [],
  };
}

describe("fetchAllPublicTrips", () => {
  beforeEach(() => {
    mockedGetTrips.mockReset();
  });

  it("collects every page, deduplicates trips, and stops at an empty page", async () => {
    mockedGetTrips
      .mockResolvedValueOnce([makeTrip(1), makeTrip(2)])
      .mockResolvedValueOnce([makeTrip(2), makeTrip(3)])
      .mockResolvedValueOnce([]);

    const trips = await fetchAllPublicTrips({ PageSize: 100, language: "EN" });

    expect(trips.map((trip) => trip.id)).toEqual([1, 2, 3]);
    expect(mockedGetTrips).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({ PageNumber: 1, PageSize: 100 })
    );
    expect(mockedGetTrips).toHaveBeenNthCalledWith(
      3,
      expect.objectContaining({ PageNumber: 3, PageSize: 100 })
    );
  });

  it("stops if the backend repeats a page", async () => {
    const firstPage = [makeTrip(1)];
    mockedGetTrips.mockResolvedValueOnce(firstPage).mockResolvedValueOnce(firstPage);

    const trips = await fetchAllPublicTrips({ PageSize: 100 });

    expect(trips.map((trip) => trip.id)).toEqual([1]);
    expect(mockedGetTrips).toHaveBeenCalledTimes(2);
  });
});
