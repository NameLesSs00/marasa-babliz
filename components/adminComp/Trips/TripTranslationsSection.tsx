"use client";

import { TripTranslationInput } from "@/models/trip";

interface TripTranslationsSectionProps {
  name: TripTranslationInput;
  onNameChange: (langKey: keyof TripTranslationInput, value: string) => void;
  description: TripTranslationInput;
  onDescriptionChange: (
    langKey: keyof TripTranslationInput,
    value: string
  ) => void;
}

export default function TripTranslationsSection({
  name,
  onNameChange,
  description,
  onDescriptionChange,
}: TripTranslationsSectionProps) {
  return (
    <div className="space-y-4 pt-4 border-t border-gray-100">
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-[#102c4c] block">
          Name & Description (English)
        </label>
        <p className="text-[11px] text-[#4c6577] mt-0.5">
          Trip content is managed in English.
        </p>
      </div>

      <div className="space-y-3">
        <div className="space-y-1.5">
          <label className="block text-[11px] font-bold text-gray-600">
            Excursion Title (EN) *
          </label>
          <input
            type="text"
            required
            value={name.en}
            onChange={(e) => onNameChange("en", e.target.value)}
            placeholder="Title in English"
            className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs font-medium text-[#102c4c] placeholder-gray-400 focus:border-[#102c4c] focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 sm:text-sm"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-[11px] font-bold text-gray-600">
            Detailed Description (EN)
          </label>
          <textarea
            rows={3}
            value={description.en}
            onChange={(e) => onDescriptionChange("en", e.target.value)}
            placeholder="Description and itinerary in English"
            className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs font-medium text-[#102c4c] placeholder-gray-400 focus:border-[#102c4c] focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 sm:text-sm"
          />
        </div>
      </div>
    </div>
  );
}

