"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { FiFilter, FiX } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import { usePublicTripsQuery } from "@/features/trips/usePublicTrips";
import { useDestinationsQuery } from "@/features/destinations/useDestinations";
import { useTripTypesQuery } from "@/features/tripTypes/useTripTypes";
import TripsHeroBanner from "./TripsHeroBanner";
import TripsFiltersPanel, { TripsFilterValues } from "./TripsFiltersPanel";
import TripsGrid from "./TripsGrid";

export default function TripsPage() {
  const { locale } = useLocale();
  const searchParams = useSearchParams();

  const initialFilters: TripsFilterValues = {
    typeIds: searchParams.getAll("type").map(Number).filter(Number.isFinite),
    destinationIds: searchParams
      .getAll("dest")
      .map(Number)
      .filter(Number.isFinite),
    minPrice: searchParams.get("minPrice")
      ? Number(searchParams.get("minPrice"))
      : undefined,
    maxPrice: searchParams.get("maxPrice")
      ? Number(searchParams.get("maxPrice"))
      : undefined,
    search: searchParams.get("q") || "",
  };
  const [filters, setFilters] = useState<TripsFilterValues>(initialFilters);
  const [mobileFilterDraft, setMobileFilterDraft] =
    useState<TripsFilterValues>(filters);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const [debouncedSearch, setDebouncedSearch] = useState(initialFilters.search);

  useEffect(() => {
    const qSearch = searchParams.get("q") || "";
    const nextFilters: TripsFilterValues = {
      typeIds: searchParams.getAll("type").map(Number).filter(Number.isFinite),
      destinationIds: searchParams
        .getAll("dest")
        .map(Number)
        .filter(Number.isFinite),
      minPrice: searchParams.get("minPrice") ? Number(searchParams.get("minPrice")) : undefined,
      maxPrice: searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : undefined,
      search: qSearch,
    };
    setFilters(nextFilters);
    setMobileFilterDraft(nextFilters);
    setDebouncedSearch(qSearch);
  }, [searchParams]);

  useEffect(() => {
    if (!isMobileFiltersOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileFiltersOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileFiltersOpen]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(filters.search);
    }, 350);
    return () => clearTimeout(timer);
  }, [filters.search]);

  const backendLanguage = useMemo(
    () => localeToBackendLanguage(locale),
    [locale]
  );

  const { data: tripTypes = [] } = useTripTypesQuery({
    PageSize: 100,
    language: backendLanguage,
  });
  const { data: destinations = [] } = useDestinationsQuery({
    PageSize: 100,
    language: backendLanguage,
  });

  const { data: allTrips = [], isLoading } = usePublicTripsQuery({
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    search: debouncedSearch,
    language: backendLanguage,
  });

  const filteredTrips = useMemo(() => {
    const selectedTripTypeNames = new Set(
      tripTypes
        .filter((tripType) => filters.typeIds.includes(tripType.id))
        .map((tripType) => tripType.name.trim().toLowerCase())
    );
    const selectedDestinationNames = new Set(
      destinations
        .filter((destination) => filters.destinationIds.includes(destination.id))
        .map((destination) => destination.name.trim().toLowerCase())
    );

    return allTrips.filter((trip) => {
      const tripTypeName = trip.tripTypeName.trim().toLowerCase();
      const destinationName = (
        trip.destinationInfo?.name ||
        trip.destination ||
        ""
      )
        .trim()
        .toLowerCase();

      return (
        (filters.typeIds.length === 0 ||
          selectedTripTypeNames.has(tripTypeName)) &&
        (filters.destinationIds.length === 0 ||
          filters.destinationIds.includes(trip.destinationInfo?.id ?? -1) ||
          selectedDestinationNames.has(destinationName))
      );
    });
  }, [
    allTrips,
    destinations,
    filters.destinationIds,
    filters.typeIds,
    tripTypes,
  ]);

  const handleFilterChange = (nextFilters: TripsFilterValues) => {
    setFilters(nextFilters);
  };

  const handleResetFilters = () => {
    const emptyFilters = {
      typeIds: [],
      destinationIds: [],
      minPrice: undefined,
      maxPrice: undefined,
      search: "",
    };
    setFilters(emptyFilters);
    setDebouncedSearch("");
  };

  const handleOpenMobileFilters = () => {
    setMobileFilterDraft(filters);
    setIsMobileFiltersOpen(true);
  };

  const handleApplyMobileFilters = () => {
    handleFilterChange(mobileFilterDraft);
    setIsMobileFiltersOpen(false);
  };

  const handleResetMobileFilters = () => {
    setMobileFilterDraft({
      typeIds: [],
      destinationIds: [],
      minPrice: undefined,
      maxPrice: undefined,
      search: "",
    });
  };

  const activeFilterCount =
    filters.typeIds.length +
    filters.destinationIds.length +
    Number(filters.minPrice !== undefined) +
    Number(filters.maxPrice !== undefined) +
    Number(filters.search.trim() !== "");

  return (
    <div className="w-full bg-[#f1fafb] min-h-screen">
      {/* Hero Banner */}
      <TripsHeroBanner />

      {/* Main Content Area */}
      <main className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16 xl:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
          <section className="min-w-0 flex-1 space-y-6 sm:space-y-8 lg:order-2">
            <div className="flex justify-end lg:hidden">
              <button
                type="button"
                onClick={handleOpenMobileFilters}
                aria-haspopup="dialog"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#dbe8ed] bg-white px-4 text-sm font-bold text-[#102c4c] shadow-sm transition hover:border-[#087ea5]"
              >
                <FiFilter className="h-4 w-4" />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="grid h-5 min-w-5 place-items-center rounded-full bg-[#087ea5] px-1 text-[10px] text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>

            <TripsGrid
              trips={filteredTrips}
              isLoading={isLoading}
              onClearFilters={handleResetFilters}
            />
          </section>

          <aside className="sticky top-28 hidden w-[280px] shrink-0 lg:order-1 lg:block xl:w-[320px]">
            <TripsFiltersPanel
              layout="sidebar"
              filters={filters}
              onChange={handleFilterChange}
              onReset={handleResetFilters}
              tripTypes={tripTypes}
              destinations={destinations}
            />
          </aside>
        </div>
      </main>

      <AnimatePresence>
        {isMobileFiltersOpen && (
          <motion.div
            className="fixed inset-0 z-[70] lg:hidden"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.button
              type="button"
              aria-label="Close filters"
              onClick={() => setIsMobileFiltersOpen(false)}
              className="absolute inset-0 h-full w-full bg-[#071d2b]/55"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-labelledby="mobile-trip-filters-title"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 right-0 flex h-full w-full max-w-[420px] flex-col bg-[#f1fafb] shadow-2xl"
            >
              <div className="flex min-h-16 items-center justify-between border-b border-[#dbe8ed] bg-white px-5">
                <h2
                  id="mobile-trip-filters-title"
                  className="text-lg font-bold text-[#102c4c]"
                >
                  Filters
                </h2>
                <button
                  type="button"
                  onClick={() => setIsMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="grid h-10 w-10 place-items-center rounded-full text-[#102c4c] transition hover:bg-[#f1fafb]"
                >
                  <FiX className="h-5 w-5" />
                </button>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto p-4">
                <TripsFiltersPanel
                  layout="sidebar"
                  filters={mobileFilterDraft}
                  onChange={setMobileFilterDraft}
                  onReset={handleResetMobileFilters}
                  tripTypes={tripTypes}
                  destinations={destinations}
                />
              </div>

              <div className="border-t border-[#dbe8ed] bg-white p-4">
                <button
                  type="button"
                  onClick={handleApplyMobileFilters}
                  className="min-h-12 w-full rounded-xl bg-[#102c4c] px-5 text-sm font-bold text-white transition hover:bg-[#087ea5]"
                >
                  Apply Filters
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
