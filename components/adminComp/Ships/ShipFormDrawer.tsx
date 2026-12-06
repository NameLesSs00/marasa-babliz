"use client";

import { useEffect, useState } from "react";
import { FiAnchor, FiCheck, FiLoader, FiX } from "react-icons/fi";
import { toast } from "sonner";
import {
  createEmptyShipLocalizedText,
  CreateShipPayload,
  normalizeShipLocalizedText,
  ShipFacilityInput,
  UpdateShipPayload,
} from "@/models/ship";
import {
  useCreateShipMutation,
  useShipMultiLangQuery,
  useUpdateShipMutation,
} from "@/features/ships/useShips";
import { useModalDismiss } from "@/shared/utils/useModalDismiss";
import ShipFacilitiesEditor from "./ShipFacilitiesEditor";

interface ShipFormDrawerProps {
  shipId: string | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ShipFormDrawer({
  shipId,
  isOpen,
  onClose,
}: ShipFormDrawerProps) {
  const isEdit = Boolean(shipId);
  const [name, setName] = useState(createEmptyShipLocalizedText);
  const [description, setDescription] = useState(createEmptyShipLocalizedText);
  const [facilities, setFacilities] = useState<ShipFacilityInput[]>([]);

  const detailsQuery = useShipMultiLangQuery(
    shipId || undefined,
    isOpen && isEdit
  );
  const createMutation = useCreateShipMutation();
  const updateMutation = useUpdateShipMutation();
  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  useModalDismiss({ isOpen, onClose, disabled: isSubmitting });

  useEffect(() => {
    if (!isOpen) return;

    if (isEdit && detailsQuery.data) {
      setName(detailsQuery.data.name);
      setDescription(detailsQuery.data.description);
      setFacilities(detailsQuery.data.facilities);
    } else if (!isEdit) {
      setName(createEmptyShipLocalizedText());
      setDescription(createEmptyShipLocalizedText());
      setFacilities([]);
    }
  }, [isOpen, isEdit, detailsQuery.data]);

  if (!isOpen) return null;

  const isLoadingDetails = isEdit && detailsQuery.isLoading;
  const hasDetailsError =
    isEdit && detailsQuery.isError && !detailsQuery.data;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (!name.en.trim()) {
      toast.error("Please enter the ship name in English.");
      return;
    }

    if (!description.en.trim()) {
      toast.error("Please enter the ship description in English.");
      return;
    }

    const invalidFacilityIndex = facilities.findIndex(
      (facility) => !facility.name.en.trim()
    );
    if (invalidFacilityIndex >= 0) {
      toast.error(
        `Enter an English name for facility ${invalidFacilityIndex + 1}, or remove it.`
      );
      return;
    }

    const invalidFacilityDetailsIndex = facilities.findIndex(
      (facility) =>
        facility.values.length === 0 ||
        facility.values.some((value) => !value.en.trim())
    );
    if (invalidFacilityDetailsIndex >= 0) {
      toast.error(
        `Add at least one English detail for facility ${invalidFacilityDetailsIndex + 1}, and complete each detail.`
      );
      return;
    }

    const normalizedFacilities = facilities.map((facility, index) => ({
      ...(facility.id ? { id: facility.id } : {}),
      name: normalizeShipLocalizedText(facility.name),
      icon: facility.icon,
      values: facility.values
        .filter((value) =>
          Object.values(value).some((text) => text.trim().length > 0)
        )
        .map(normalizeShipLocalizedText),
      order: index + 1,
    }));

    const payload: CreateShipPayload = {
      name: normalizeShipLocalizedText(name),
      description: normalizeShipLocalizedText(description),
      facilities: normalizedFacilities,
    };

    if (isEdit && shipId) {
      const updatePayload: UpdateShipPayload = { ...payload, id: shipId };
      updateMutation.mutate(updatePayload, { onSuccess: onClose });
      return;
    }

    createMutation.mutate(payload, { onSuccess: onClose });
  };

  const title = isEdit ? "Edit Ship" : "Add Ship";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ship-form-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#102c4c]/40 backdrop-blur-xs"
    >
      <div className="flex h-full w-full max-w-3xl flex-col overflow-hidden bg-white shadow-2xl">
        <div className="flex shrink-0 items-center justify-between border-b border-gray-100 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#102c4c]/10 text-[#102c4c]">
              <FiAnchor className="h-5 w-5" />
            </div>
            <div>
              <h2
                id="ship-form-title"
                className="text-base font-bold text-[#102c4c]"
              >
                {title}
              </h2>
              <p className="text-xs text-[#4c6577]">
                Manage the English ship profile and onboard facilities.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close drawer"
            className="cursor-pointer rounded-xl p-2 text-gray-400 transition hover:bg-gray-100 hover:text-[#102c4c] disabled:opacity-50"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        {isLoadingDetails ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-2 text-gray-400">
            <FiLoader className="h-6 w-6 animate-spin text-[#087ea5]" />
            <span className="text-xs font-medium">Loading ship details...</span>
          </div>
        ) : hasDetailsError ? (
          <div
            role="alert"
            className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center"
          >
            <p className="text-sm font-bold text-[#102c4c]">
              Could not load this ship.
            </p>
            <button
              type="button"
              onClick={() => detailsQuery.refetch()}
              className="rounded-xl bg-[#102c4c] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#087ea5]"
            >
              Retry
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex min-h-0 flex-1 flex-col overflow-hidden"
          >
            <div className="flex-1 space-y-5 overflow-y-auto p-5">
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="ship-name-en"
                    className="mb-1.5 block text-xs font-bold text-[#102c4c]"
                  >
                    Ship Name (English) <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="ship-name-en"
                    type="text"
                    required
                    value={name.en}
                    onChange={(event) =>
                      setName((current) => ({
                        ...current,
                        en: event.target.value,
                      }))
                    }
                    placeholder="e.g. Red Sea Explorer"
                    className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm font-medium text-[#102c4c] outline-none focus:border-[#102c4c] focus:ring-2 focus:ring-[#102c4c]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ship-description-en"
                    className="mb-1.5 block text-xs font-bold text-[#102c4c]"
                  >
                    Description (English){" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="ship-description-en"
                    rows={4}
                    required
                    value={description.en}
                    onChange={(event) =>
                      setDescription((current) => ({
                        ...current,
                        en: event.target.value,
                      }))
                    }
                    placeholder="Describe this ship and the experience it supports."
                    className="w-full resize-y rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-[#102c4c] outline-none focus:border-[#102c4c] focus:ring-2 focus:ring-[#102c4c]/15"
                  />
                </div>
              </div>

              <ShipFacilitiesEditor
                facilities={facilities}
                onChange={setFacilities}
              />
            </div>

            <div className="flex shrink-0 items-center justify-end gap-2 border-t border-gray-100 bg-[#f7fcfd] p-4">
              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="cursor-pointer rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#102c4c] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#087ea5] disabled:opacity-50"
              >
                {isSubmitting ? (
                  <FiLoader className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <FiCheck className="h-3.5 w-3.5 text-[#e1f6fa]" />
                )}
                <span>{isEdit ? "Save Changes" : "Create Ship"}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
