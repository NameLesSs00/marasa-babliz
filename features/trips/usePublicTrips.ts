import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getTrips } from "@/clientApi/tripsApi";
import { TripApiItem, TripsQueryParams } from "@/models/trip";

export interface PublicTripsFilters {
  typeId?: number;
  destinationId?: number;
  category?: number;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  language?: TripsQueryParams["language"];
}

export const PUBLIC_TRIPS_QUERY_KEY = ["publicTrips"] as const;
const PUBLIC_TRIPS_PAGE_SIZE = 100;

export async function fetchAllPublicTrips(
  queryParams: TripsQueryParams
): Promise<TripApiItem[]> {
  const allTrips: TripApiItem[] = [];
  const seenTripIds = new Set<number>();
  let pageNumber = 1;

  while (true) {
    const pageTrips = await getTrips({
      ...queryParams,
      PageNumber: pageNumber,
    });
    const newTrips = pageTrips.filter((trip) => !seenTripIds.has(trip.id));

    if (newTrips.length === 0) break;

    newTrips.forEach((trip) => seenTripIds.add(trip.id));
    allTrips.push(...newTrips);
    pageNumber += 1;
  }

  return allTrips;
}

export function usePublicTripsQuery(filters: PublicTripsFilters) {
  const queryParams: TripsQueryParams = {
    PageNumber: 1,
    PageSize: PUBLIC_TRIPS_PAGE_SIZE,
    includeInactive: false,
    TypeId: filters.typeId,
    DestinationId: filters.destinationId,
    Category: filters.category,
    MinPrice: filters.minPrice,
    MaxPrice: filters.maxPrice,
    SearchItem: filters.search?.trim() ? filters.search.trim() : undefined,
    language: filters.language || "EN",
  };

  return useQuery<TripApiItem[]>({
    queryKey: [...PUBLIC_TRIPS_QUERY_KEY, queryParams],
    queryFn: () => fetchAllPublicTrips(queryParams),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
  });
}
