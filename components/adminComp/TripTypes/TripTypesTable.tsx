"use client";

import { FiEdit2, FiImage, FiRotateCcw, FiTrash2, FiTag } from "react-icons/fi";
import { TripTypeItem } from "@/models/tripType";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import SafeImage from "@/shared/components/SafeImage";

interface TripTypesTableProps {
  items: TripTypeItem[];
  isLoading: boolean;
  isDeletedView?: boolean;
  restoringId?: number | null;
  onEdit: (item: TripTypeItem) => void;
  onEditImage: (item: TripTypeItem) => void;
  onDelete: (item: TripTypeItem) => void;
  onRestore?: (item: TripTypeItem) => void;
}

export default function TripTypesTable({
  items,
  isLoading,
  isDeletedView = false,
  restoringId = null,
  onEdit,
  onEditImage,
  onDelete,
  onRestore,
}: TripTypesTableProps) {
  if (isLoading) {
    return (
      <div className="w-full bg-white rounded-[24px] p-8 border border-[#102c4c]/10 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04)]">
        <div className="animate-pulse space-y-4">
          <div className="h-10 bg-gray-100 rounded-xl w-full" />
          <div className="h-16 bg-gray-50 rounded-xl w-full" />
          <div className="h-16 bg-gray-50 rounded-xl w-full" />
          <div className="h-16 bg-gray-50 rounded-xl w-full" />
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="w-full bg-white rounded-[24px] sm:rounded-[28px] p-10 sm:p-14 border border-[#102c4c]/10 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04)] text-center flex flex-col items-center justify-center">
        <div className="w-14 h-14 rounded-2xl bg-[#102c4c]/5 text-[#102c4c] flex items-center justify-center mb-3">
          <FiTag className="w-7 h-7 text-[#102c4c]" />
        </div>
        <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#102c4c]">
          No Trip Types Found
        </h3>
        <p className="font-[family-name:var(--font-lato)] text-xs sm:text-sm text-[#4c6577] max-w-md mt-1">
          No categories match your search criteria. Try a different query or create a new trip type.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full bg-white rounded-[24px] sm:rounded-[28px] border border-[#102c4c]/10 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04)] overflow-hidden">
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[680px] text-left border-collapse table-auto sm:table-fixed">
          <thead>
            <tr className="border-b border-gray-100 bg-[#f7fcfd]/70 text-[11px] font-bold uppercase tracking-[0.14em] text-[#4c6577]">
              <th className="py-4 px-6 w-24 sm:w-[12%]">ID</th>
              <th className="py-4 px-6 w-28 sm:w-[15%]">Photo</th>
              <th className="py-4 px-6 sm:w-[53%]">Name (English)</th>
              <th className="py-4 px-6 text-right w-44 sm:w-[20%]">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-xs sm:text-sm font-[family-name:var(--font-lato)]">
            {items.map((item) => {
              const fullImageUrl = resolveApiImageUrl(item.imageUrl);

              return (
                <tr
                  key={item.id}
                  className="hover:bg-[#f7fcfd]/40 transition-colors group"
                >
                  <td className="py-4 px-6 font-bold text-[#102c4c]">
                    #{item.id}
                  </td>
                  <td className="py-4 px-6">
                    <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-gray-100 border border-[#102c4c]/10 shrink-0">
                      <SafeImage
                        src={fullImageUrl}
                        alt={item.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                        unoptimized
                        placeholderSize="xs"
                      />
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="font-semibold text-[#102c4c] text-sm sm:text-base">
                      {item.name || "(Unnamed)"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      {isDeletedView ? (
                        <button
                          type="button"
                          disabled={restoringId === item.id}
                          onClick={() => onRestore?.(item)}
                          title="Restore Trip Type"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-bold transition disabled:opacity-50 cursor-pointer"
                        >
                          <FiRotateCcw className="w-3.5 h-3.5" />
                          <span>{restoringId === item.id ? "Restoring..." : "Restore"}</span>
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => onEdit(item)}
                            title="Edit Names & Details"
                            className="p-2 rounded-xl text-[#102c4c] hover:bg-[#f7fcfd] hover:text-[#087ea5] transition cursor-pointer"
                          >
                            <FiEdit2 className="w-4 h-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() => onEditImage(item)}
                            title="Edit Photo Alone"
                            className="p-2 rounded-xl text-[#102c4c] hover:bg-[#f7fcfd] hover:text-[#102c4c] transition cursor-pointer"
                          >
                            <FiImage className="w-4 h-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() => onDelete(item)}
                            title="Delete Trip Type"
                            className="p-2 rounded-xl text-red-600 hover:bg-red-50 transition cursor-pointer"
                          >
                            <FiTrash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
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
