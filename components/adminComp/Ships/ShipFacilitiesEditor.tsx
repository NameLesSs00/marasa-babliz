"use client";

import { FiPlus, FiTrash2 } from "react-icons/fi";
import {
  createEmptyShipLocalizedText,
  ShipFacilityInput,
} from "@/models/ship";
import { DEFAULT_ICON_NAME } from "@/shared/utils/iconRegistry";
import IconPickerField from "@/components/adminComp/Common/IconPickerField";

interface ShipFacilitiesEditorProps {
  facilities: ShipFacilityInput[];
  onChange: (facilities: ShipFacilityInput[]) => void;
}

export default function ShipFacilitiesEditor({
  facilities,
  onChange,
}: ShipFacilitiesEditorProps) {
  const handleAddFacility = () => {
    onChange([
      ...facilities,
      {
        name: createEmptyShipLocalizedText(),
        icon: DEFAULT_ICON_NAME,
        values: [createEmptyShipLocalizedText()],
        order: facilities.length + 1,
      },
    ]);
  };

  const handleUpdateFacility = (
    index: number,
    updated: ShipFacilityInput
  ) => {
    onChange(facilities.map((facility, i) => (i === index ? updated : facility)));
  };

  const handleRemoveFacility = (index: number) => {
    onChange(
      facilities
        .filter((_, i) => i !== index)
        .map((facility, order) => ({ ...facility, order: order + 1 }))
    );
  };

  return (
    <section className="space-y-3 border-t border-gray-100 pt-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#102c4c]">
            Facilities ({facilities.length})
          </h3>
          <p className="mt-0.5 text-[11px] text-[#4c6577]">
            Add onboard facilities and their details in English.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddFacility}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#102c4c]/20 bg-[#f7fcfd] px-3 py-1.5 text-xs font-bold text-[#102c4c] transition hover:bg-[#102c4c] hover:text-white"
        >
          <FiPlus className="h-3.5 w-3.5" />
          <span>Add Facility</span>
        </button>
      </div>

      {facilities.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-gray-300 bg-gray-50/50 px-4 py-6 text-center text-xs text-gray-500">
          No facilities added yet.
        </p>
      ) : (
        <div className="space-y-3">
          {facilities.map((facility, index) => (
            <div
              key={facility.id || `facility-${index}`}
              className="space-y-3 rounded-2xl border border-gray-200 bg-[#f7fcfd]/40 p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <label
                    htmlFor={`ship-facility-name-${index}`}
                    className="mb-1.5 block text-[11px] font-bold text-[#102c4c]"
                  >
                    Facility Name (EN) *
                  </label>
                  <input
                    id={`ship-facility-name-${index}`}
                    type="text"
                    value={facility.name.en}
                    onChange={(event) =>
                      handleUpdateFacility(index, {
                        ...facility,
                        name: { ...facility.name, en: event.target.value },
                      })
                    }
                    placeholder="e.g. Sun Deck"
                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-[#102c4c] outline-none focus:border-[#102c4c] focus:ring-1 focus:ring-[#102c4c]"
                  />
                </div>
                <div className="flex items-end gap-2">
                  <div className="w-40">
                    <IconPickerField
                      compact
                      label="Icon"
                      value={facility.icon}
                      modalTitle="Choose Ship Facility Icon"
                      onChange={(icon) =>
                        handleUpdateFacility(index, { ...facility, icon })
                      }
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveFacility(index)}
                    aria-label={`Remove ${facility.name.en || `facility ${index + 1}`}`}
                    title="Remove facility"
                    className="mb-0.5 rounded-lg border border-red-200 bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                  >
                    <FiTrash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="space-y-2 border-t border-gray-200/80 pt-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#102c4c]">
                    Details (EN) <span className="text-red-500">*</span>
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleUpdateFacility(index, {
                        ...facility,
                        values: [
                          ...facility.values,
                          createEmptyShipLocalizedText(),
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold text-[#087ea5] transition hover:bg-[#e1f6fa]/50"
                  >
                    <FiPlus className="h-3 w-3" />
                    <span>Add detail</span>
                  </button>
                </div>

                {facility.values.length === 0 ? (
                  <p className="text-[11px] text-gray-500">
                    Add at least one English detail for this facility.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {facility.values.map((value, valueIndex) => (
                      <div
                        key={`${facility.id || index}-value-${valueIndex}`}
                        className="flex items-center gap-2"
                      >
                        <input
                          type="text"
                          required
                          aria-label={`Facility ${index + 1} detail ${valueIndex + 1} in English`}
                          value={value.en}
                          onChange={(event) => {
                            const values = facility.values.map((item, i) =>
                              i === valueIndex
                                ? { ...item, en: event.target.value }
                                : item
                            );
                            handleUpdateFacility(index, {
                              ...facility,
                              values,
                            });
                          }}
                          placeholder="e.g. 24 guest capacity"
                          className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-[#102c4c] outline-none focus:border-[#102c4c] focus:ring-1 focus:ring-[#102c4c]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            handleUpdateFacility(index, {
                              ...facility,
                              values: facility.values.filter(
                                (_, i) => i !== valueIndex
                              ),
                            })
                          }
                          disabled={facility.values.length === 1}
                          aria-label={`Remove detail ${valueIndex + 1}`}
                          title={
                            facility.values.length === 1
                              ? "Each facility needs at least one detail"
                              : "Remove detail"
                          }
                          className="rounded-lg border border-gray-200 bg-white p-2 text-gray-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <FiTrash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
