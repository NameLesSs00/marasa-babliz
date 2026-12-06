"use client";

import { useEffect, useState } from "react";
import {
  FiArrowDown,
  FiArrowUp,
  FiCheck,
  FiLayers,
  FiLoader,
  FiX,
} from "react-icons/fi";
import { ShipApiItem, ShipFacilityApiItem } from "@/models/ship";
import { useReorderShipFacilitiesMutation } from "@/features/ships/useShips";
import { useModalDismiss } from "@/shared/utils/useModalDismiss";
import DynamicIcon from "@/components/adminComp/Common/DynamicIcon";

interface ShipFacilitiesReorderDrawerProps {
  ship: ShipApiItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ShipFacilitiesReorderDrawer({
  ship,
  isOpen,
  onClose,
}: ShipFacilitiesReorderDrawerProps) {
  const [items, setItems] = useState<ShipFacilityApiItem[]>([]);
  const reorderMutation = useReorderShipFacilitiesMutation(ship?.id);

  useEffect(() => {
    if (ship?.facilities) {
      setItems(
        [...ship.facilities].sort((a, b) => a.order - b.order)
      );
    }
  }, [ship]);

  useModalDismiss({
    isOpen,
    onClose,
    disabled: reorderMutation.isPending,
  });

  if (!isOpen || !ship) return null;

  const handleShift = (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= items.length) return;

    const updated = [...items];
    [updated[index], updated[targetIndex]] = [
      updated[targetIndex],
      updated[index],
    ];
    setItems(updated.map((item, order) => ({ ...item, order: order + 1 })));
  };

  const handleSave = () => {
    reorderMutation.mutate(
      items.map((facility, order) => ({ id: facility.id, order: order + 1 })),
      { onSuccess: onClose }
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ship-facilities-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#102c4c]/40 backdrop-blur-xs"
    >
      <div className="flex h-full w-full max-w-md flex-col overflow-hidden bg-white shadow-2xl">
        <div className="flex shrink-0 items-center justify-between border-b border-gray-100 p-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#102c4c]/10 text-[#102c4c]">
              <FiLayers className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h2
                id="ship-facilities-title"
                className="text-base font-bold text-[#102c4c]"
              >
                Reorder Facilities
              </h2>
              <p className="line-clamp-1 text-xs text-[#4c6577]">
                {ship.name} ({items.length})
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={reorderMutation.isPending}
            aria-label="Close drawer"
            className="cursor-pointer rounded-xl p-2 text-gray-400 transition hover:bg-gray-100 hover:text-[#102c4c] disabled:opacity-50"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-2 overflow-y-auto p-5">
          {items.length === 0 ? (
            <p className="py-12 text-center text-xs text-gray-400">
              No facilities available to reorder.
            </p>
          ) : (
            items.map((facility, index) => (
              <div
                key={facility.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-[#f7fcfd]/60 p-3 transition hover:bg-[#f7fcfd]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#102c4c] text-xs font-bold text-[#e1f6fa]">
                    {index + 1}
                  </span>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white text-[#102c4c]">
                    <DynamicIcon name={facility.icon} className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-[#102c4c]">
                      {facility.name}
                    </p>
                    {facility.values.length > 0 && (
                      <p className="truncate text-[11px] text-gray-500">
                        {facility.values.join(" · ")}
                      </p>
                    )}
                  </div>
                </div>
                <div className="ml-2 flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleShift(index, "up")}
                    disabled={index === 0 || reorderMutation.isPending}
                    title="Move up"
                    className="cursor-pointer rounded-lg border border-gray-200 bg-white p-1.5 text-gray-600 hover:text-[#102c4c] disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <FiArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShift(index, "down")}
                    disabled={
                      index === items.length - 1 || reorderMutation.isPending
                    }
                    title="Move down"
                    className="cursor-pointer rounded-lg border border-gray-200 bg-white p-1.5 text-gray-600 hover:text-[#102c4c] disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <FiArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="flex shrink-0 items-center justify-end gap-2 border-t border-gray-100 bg-[#f7fcfd] p-4">
          <button
            type="button"
            onClick={onClose}
            disabled={reorderMutation.isPending}
            className="cursor-pointer rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={reorderMutation.isPending || items.length === 0}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#102c4c] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#087ea5] disabled:opacity-50"
          >
            {reorderMutation.isPending ? (
              <FiLoader className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <FiCheck className="h-3.5 w-3.5 text-[#e1f6fa]" />
            )}
            <span>Save Order</span>
          </button>
        </div>
      </div>
    </div>
  );
}
