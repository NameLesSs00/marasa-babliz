"use client";

import {
  FiAnchor,
  FiEdit2,
  FiImage,
  FiLayers,
  FiTrash2,
} from "react-icons/fi";
import { ShipApiItem } from "@/models/ship";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import SafeImage from "@/shared/components/SafeImage";

interface ShipsTableProps {
  ships: ShipApiItem[];
  isLoading: boolean;
  onEdit: (ship: ShipApiItem) => void;
  onDelete: (ship: ShipApiItem) => void;
  onOpenImages: (ship: ShipApiItem) => void;
  onOpenFacilities: (ship: ShipApiItem) => void;
}

export default function ShipsTable({
  ships,
  isLoading,
  onEdit,
  onDelete,
  onOpenImages,
  onOpenFacilities,
}: ShipsTableProps) {
  if (isLoading) {
    return (
      <div className="overflow-hidden rounded-2xl border border-[#102c4c]/10 bg-white shadow-xs">
        <div className="p-8 text-center text-xs font-medium text-gray-400">
          Loading ships...
        </div>
      </div>
    );
  }

  if (ships.length === 0) {
    return (
      <div className="rounded-2xl border border-[#102c4c]/10 bg-white p-12 text-center shadow-xs">
        <FiAnchor className="mx-auto mb-3 h-7 w-7 text-[#087ea5]" />
        <p className="mb-1 text-sm font-bold text-[#102c4c]">No Ships Found</p>
        <p className="text-xs text-gray-500">
          Add a ship to manage its profile, facilities, and photos.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#102c4c]/10 bg-white shadow-xs">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-gray-100 bg-[#f7fcfd]/60 text-[11px] font-bold uppercase tracking-wider text-[#102c4c]">
              <th className="px-4 py-3">Ship</th>
              <th className="px-4 py-3">Facilities</th>
              <th className="px-4 py-3">Photos</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {ships.map((ship) => {
              const cover = [...(ship.images || [])].sort(
                (a, b) => a.order - b.order
              )[0];
              const coverUrl = cover
                ? resolveApiImageUrl(cover.imageUrl)
                : null;
              const facilitiesCount = ship.facilities?.length || 0;
              const photosCount = ship.images?.length || 0;

              return (
                <tr
                  key={ship.id}
                  className="group transition hover:bg-[#f7fcfd]/40"
                >
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3.5">
                      <button
                        type="button"
                        onClick={() => onOpenImages(ship)}
                        title="Manage ship photos"
                        aria-label={`Manage photos for ${ship.name}`}
                        className="group/image relative h-16 w-24 shrink-0 cursor-pointer overflow-hidden rounded-xl border border-gray-200 bg-[#e5f6fb] transition hover:ring-2 hover:ring-[#102c4c]/30 sm:h-20 sm:w-28"
                      >
                        <SafeImage
                          src={coverUrl}
                          alt={cover ? `${ship.name} cover` : ""}
                          fill
                          sizes="112px"
                          className="object-cover transition duration-300 group-hover/image:scale-105"
                          unoptimized
                          placeholderSize="xs"
                        />
                        <span className="absolute bottom-1 right-1 inline-flex items-center gap-1 rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs">
                          <FiImage className="h-2.5 w-2.5 text-[#e1f6fa]" />
                          <span>{photosCount}</span>
                        </span>
                      </button>
                      <div className="min-w-0 max-w-xs sm:max-w-sm">
                        <p className="truncate text-xs font-bold text-[#102c4c] sm:text-sm">
                          {ship.name}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-gray-500">
                          {ship.description || "No description"}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="whitespace-nowrap px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => onOpenFacilities(ship)}
                      title="Reorder facilities"
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#102c4c]/15 bg-[#102c4c]/5 px-2.5 py-1 text-xs font-semibold text-[#102c4c] transition hover:bg-[#102c4c]/10"
                    >
                      <FiLayers className="h-3 w-3" />
                      <span>{facilitiesCount}</span>
                    </button>
                  </td>

                  <td className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold text-[#102c4c]">
                    {photosCount}
                  </td>

                  <td className="whitespace-nowrap px-4 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => onOpenImages(ship)}
                        title="Manage photos"
                        aria-label={`Manage photos for ${ship.name}`}
                        className="cursor-pointer rounded-lg border border-gray-200 bg-white p-1.5 text-gray-600 transition hover:bg-gray-50 hover:text-[#102c4c]"
                      >
                        <FiImage className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenFacilities(ship)}
                        title="Reorder facilities"
                        aria-label={`Reorder facilities for ${ship.name}`}
                        className="cursor-pointer rounded-lg border border-gray-200 bg-white p-1.5 text-gray-600 transition hover:bg-gray-50 hover:text-[#102c4c]"
                      >
                        <FiLayers className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(ship)}
                        title="Edit ship"
                        aria-label={`Edit ${ship.name}`}
                        className="cursor-pointer rounded-lg border border-gray-200 bg-white p-1.5 text-[#102c4c] transition hover:bg-gray-50"
                      >
                        <FiEdit2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(ship)}
                        title="Delete ship"
                        aria-label={`Delete ${ship.name}`}
                        className="cursor-pointer rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600 transition hover:bg-red-100"
                      >
                        <FiTrash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
