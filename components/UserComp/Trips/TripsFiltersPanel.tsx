"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FiSearch, FiX } from "react-icons/fi";
import { DestinationApiItem } from "@/models/destination";
import { TripTypeItem } from "@/models/tripType";
import { useLocale } from "@/shared/providers/LocaleProvider";
import TripsPriceFilterFields from "./TripsPriceFilterFields";

export interface TripsFilterValues {
  typeIds: number[];
  destinationIds: number[];
  minPrice?: number;
  maxPrice?: number;
  search: string;
}

interface CheckboxFilterGroupProps {
  title: string;
  options: { id: number; label: string }[];
  selectedIds: number[];
  onToggle: (id: number) => void;
}

function CheckboxFilterGroup({
  title,
  options,
  selectedIds,
  onToggle,
}: CheckboxFilterGroupProps) {
  return (
    <fieldset className="space-y-2 border-b border-gray-100 pb-4">
      <legend className="text-xs font-bold uppercase tracking-wider text-[#102c4c]">
        {title}
      </legend>
      <div className="max-h-44 space-y-2 overflow-y-auto pr-1">
        {options.map((option) => (
          <label
            key={option.id}
            className="flex cursor-pointer items-center gap-2.5 rounded-lg px-1 py-1 text-sm text-[#4c6577] transition hover:bg-[#f1fafb]"
          >
            <input
              type="checkbox"
              checked={selectedIds.includes(option.id)}
              onChange={() => onToggle(option.id)}
              className="h-4 w-4 shrink-0 accent-[#087ea5]"
            />
            <span className="min-w-0 flex-1">{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

interface TripsFiltersPanelProps {
  filters: TripsFilterValues;
  onChange: (next: TripsFilterValues) => void;
  onReset: () => void;
  tripTypes: TripTypeItem[];
  destinations: DestinationApiItem[];
  layout?: "horizontal" | "sidebar";
}

export default function TripsFiltersPanel({
  filters,
  onChange,
  onReset,
  tripTypes,
  destinations,
  layout = "horizontal",
}: TripsFiltersPanelProps) {
  const { dictionary } = useLocale();
  const shouldReduce = useReducedMotion();
  const t = dictionary.tripsPage?.filters || {
    searchPlaceholder: "Search trips...",
    allTypes: "All Types",
    allDestinations: "All Destinations",
    minPrice: "Min Price",
    maxPrice: "Max Price",
    priceRange: "Price Range",
    clearFilters: "Clear Filters",
  };

  const hasActiveFilters = Boolean(
    filters.typeIds.length > 0 ||
      filters.destinationIds.length > 0 ||
      filters.minPrice !== undefined ||
      filters.maxPrice !== undefined ||
      filters.search.trim() !== ""
  );
  const isSidebar = layout === "sidebar";
  const toggleSelection = (
    field: "typeIds" | "destinationIds",
    id: number
  ) => {
    const selectedIds = filters[field];
    onChange({
      ...filters,
      [field]: selectedIds.includes(id)
        ? selectedIds.filter((selectedId) => selectedId !== id)
        : [...selectedIds, id],
    });
  };

  return (
    <motion.div
      initial={shouldReduce ? undefined : { opacity: 0, y: 16 }}
      animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="w-full rounded-2xl border border-gray-100 bg-white p-4 shadow-[0px_12px_32px_0px_#102c4c1A] font-[family-name:var(--font-lato)] sm:p-5"
    >
      {isSidebar && (
        <h2 className="mb-4 text-base font-bold text-[#102c4c]">
          Filter trips
        </h2>
      )}
      <div
        className={`grid grid-cols-1 gap-3 sm:gap-4 ${
          isSidebar
            ? ""
            : "sm:grid-cols-2 lg:grid-cols-6 lg:items-center xl:grid-cols-12"
        }`}
      >
        {/* Search Input */}
        <div
          className={`relative ${
            isSidebar ? "" : "sm:col-span-2 lg:col-span-3 xl:col-span-3"
          }`}
        >
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#102c4c]/50 pointer-events-none" />
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            className="w-full pl-9 pr-8 py-2.5 text-xs sm:text-[13px] xl:text-sm rounded-xl border border-gray-200 bg-[#F8F9FA] text-[#102c4c] placeholder:text-[#102c4c]/40 focus:border-[#102c4c] focus:ring-1 focus:ring-[#102c4c] outline-hidden transition-colors"
          />
          {filters.search && (
            <button
              type="button"
              onClick={() => onChange({ ...filters, search: "" })}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              <FiX className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Trip Types */}
        <div
          className={`relative ${
            isSidebar ? "" : "sm:col-span-1 lg:col-span-3 xl:col-span-2"
          }`}
        >
          <CheckboxFilterGroup
            title="Trip Types"
            options={tripTypes.map((type) => ({
              id: type.id,
              label: type.name,
            }))}
            selectedIds={filters.typeIds}
            onToggle={(id) => toggleSelection("typeIds", id)}
          />
        </div>

        {/* Destinations */}
        <div
          className={`relative ${
            isSidebar ? "" : "sm:col-span-1 lg:col-span-2 xl:col-span-3"
          }`}
        >
          <CheckboxFilterGroup
            title="Destinations"
            options={destinations.map((destination) => ({
              id: destination.id,
              label: destination.name,
            }))}
            selectedIds={filters.destinationIds}
            onToggle={(id) => toggleSelection("destinationIds", id)}
          />
        </div>

        {/* Price Inputs */}
        <div
          className={
            isSidebar ? "" : "sm:col-span-1 lg:col-span-2 xl:col-span-2"
          }
        >
          <TripsPriceFilterFields
            minPrice={filters.minPrice}
            maxPrice={filters.maxPrice}
            onMinPriceChange={(val) => onChange({ ...filters, minPrice: val })}
            onMaxPriceChange={(val) => onChange({ ...filters, maxPrice: val })}
          />
        </div>
      </div>

      {/* Active Filters Clear Row */}
      {hasActiveFilters && (
        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
          <span className="text-[#4c6577] font-medium">
            Active filters applied
          </span>
          <button
            type="button"
            onClick={onReset}
            className="text-[#087ea5] hover:text-[#087ea5] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer"
          >
            <FiX className="w-3.5 h-3.5" />
            <span>{t.clearFilters}</span>
          </button>
        </div>
      )}
    </motion.div>
  );
}
