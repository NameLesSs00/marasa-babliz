"use client";

import { FiPlus, FiTrash2 } from "react-icons/fi";
import { TripTranslationInput } from "@/models/trip";

interface TripLocalizedListEditorProps {
  label: string;
  placeholder: string;
  items: TripTranslationInput[];
  onChange: (newItems: TripTranslationInput[]) => void;
}

export default function TripLocalizedListEditor({
  label,
  placeholder,
  items,
  onChange,
}: TripLocalizedListEditorProps) {
  const handleAddItem = () => {
    const newItem: TripTranslationInput = {
      en: "",
      fr: "",
      ru: "",
      ro: "",
      it: "",
    };
    onChange([...items, newItem]);
  };

  const handleRemoveItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  const handleFieldChange = (index: number, value: string) => {
    const updated = items.map((item, i) =>
      i === index ? { ...item, en: value } : item
    );
    onChange(updated);
  };

  return (
    <div className="space-y-3 pt-3 border-t border-gray-100">
      <div className="flex items-center justify-between">
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-[#102c4c] block">
            {label} ({items.length})
          </label>
          <span className="text-[11px] text-[#4c6577]">
            Entries are maintained in English.
          </span>
        </div>
        <button
          type="button"
          onClick={handleAddItem}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#102c4c]/20 bg-[#f7fcfd] text-xs font-bold text-[#102c4c] hover:bg-[#102c4c] hover:text-white transition cursor-pointer"
        >
          <FiPlus className="w-3.5 h-3.5" />
          <span>Add {label.replace(/s$/, "")}</span>
        </button>
      </div>

      {items.length === 0 ? (
        <p className="text-xs text-gray-400 italic py-1">
          No entries added yet. Click &quot;Add {label.replace(/s$/, "")}&quot; to configure.
        </p>
      ) : (
        <div className="space-y-3">
          {items.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-gray-200 bg-[#f7fcfd]/40 p-3.5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#102c4c]">
                  #{index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemoveItem(index)}
                  title="Remove Item"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-700 transition cursor-pointer"
                >
                  <FiTrash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-[#102c4c]">
                  English (EN)
                </label>
                <input
                  type="text"
                  value={item.en}
                  onChange={(e) =>
                    handleFieldChange(index, e.target.value)
                  }
                  placeholder={`${placeholder} in English`}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[#102c4c] font-medium placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#102c4c]"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
