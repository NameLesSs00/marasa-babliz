"use client";

import { useEffect, useMemo, useState } from "react";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheck,
  FiImage,
  FiLoader,
  FiTrash2,
  FiUploadCloud,
  FiX,
} from "react-icons/fi";
import { ShipApiItem, ShipImageApiItem } from "@/models/ship";
import {
  useDeleteShipImageMutation,
  useReorderShipImagesMutation,
  useShipByIdQuery,
  useUploadShipImagesMutation,
} from "@/features/ships/useShips";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import { useModalDismiss } from "@/shared/utils/useModalDismiss";
import SafeImage from "@/shared/components/SafeImage";

interface ShipImagesDrawerProps {
  ship: ShipApiItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ShipImagesDrawer({
  ship,
  isOpen,
  onClose,
}: ShipImagesDrawerProps) {
  const [localImages, setLocalImages] = useState<ShipImageApiItem[]>([]);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const detailsQuery = useShipByIdQuery(ship?.id, "en", isOpen);
  const serverImages = useMemo(
    () =>
      [...(detailsQuery.data?.images || [])].sort(
        (a, b) => a.order - b.order
      ),
    [detailsQuery.data?.images]
  );
  const uploadMutation = useUploadShipImagesMutation(ship?.id);
  const deleteMutation = useDeleteShipImageMutation(ship?.id);
  const reorderMutation = useReorderShipImagesMutation(ship?.id);
  const isBusy =
    uploadMutation.isPending ||
    deleteMutation.isPending ||
    reorderMutation.isPending;

  useEffect(() => {
    setLocalImages(serverImages);
  }, [serverImages]);

  useModalDismiss({ isOpen, onClose, disabled: isBusy });

  if (!isOpen || !ship) return null;

  const handleFilesSelected = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length > 0) {
      uploadMutation.mutate(files);
    }
    event.target.value = "";
  };

  const handleDelete = (imageId: string) => {
    setDeletingId(imageId);
    deleteMutation.mutate(imageId, {
      onSuccess: () =>
        setLocalImages((current) =>
          current.filter((image) => image.id !== imageId)
        ),
      onSettled: () => setDeletingId(null),
    });
  };

  const handleShiftOrder = (index: number, direction: "previous" | "next") => {
    const targetIndex = direction === "previous" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= localImages.length) return;

    const updated = [...localImages];
    [updated[index], updated[targetIndex]] = [
      updated[targetIndex],
      updated[index],
    ];
    setLocalImages(updated.map((image, order) => ({ ...image, order })));
  };

  const handleSaveOrder = () => {
    reorderMutation.mutate(
      localImages.map((image, order) => ({ imageId: image.id, order }))
    );
  };

  const isOrderDirty =
    serverImages.length === localImages.length &&
    localImages.some((image, index) => image.id !== serverImages[index]?.id);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ship-images-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#102c4c]/40 backdrop-blur-xs"
    >
      <div className="flex h-full w-full max-w-2xl flex-col overflow-hidden bg-white shadow-2xl">
        <div className="flex shrink-0 items-center justify-between border-b border-gray-100 p-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#102c4c]/10 text-[#102c4c]">
              <FiImage className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h2
                id="ship-images-title"
                className="text-base font-bold text-[#102c4c]"
              >
                Ship Photos
              </h2>
              <p className="truncate text-xs text-[#4c6577]">
                {ship.name} ({localImages.length})
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isBusy}
            aria-label="Close drawer"
            className="cursor-pointer rounded-xl p-2 text-gray-400 transition hover:bg-gray-100 hover:text-[#102c4c] disabled:opacity-50"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          <label
            className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-gray-300 bg-[#f7fcfd]/50 p-6 text-center transition hover:border-[#102c4c] hover:bg-[#f7fcfd] ${
              isBusy ? "pointer-events-none opacity-60" : ""
            }`}
          >
            <input
              type="file"
              multiple
              accept="image/*"
              className="hidden"
              onChange={handleFilesSelected}
              disabled={isBusy}
            />
            {uploadMutation.isPending ? (
              <>
                <FiLoader className="h-8 w-8 animate-spin text-[#087ea5]" />
                <span className="text-xs font-bold text-[#102c4c]">
                  Uploading photos...
                </span>
              </>
            ) : (
              <>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#087ea5] shadow-xs">
                  <FiUploadCloud className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#102c4c]">
                    Click to select ship photos
                  </p>
                  <p className="text-[11px] text-gray-500">
                    Select one or more image files.
                  </p>
                </div>
              </>
            )}
          </label>

          {detailsQuery.isLoading ? (
            <div className="flex flex-col items-center justify-center gap-2 py-12 text-gray-400">
              <FiLoader className="h-6 w-6 animate-spin text-[#087ea5]" />
              <span className="text-xs font-medium">Loading ship photos...</span>
            </div>
          ) : detailsQuery.isError ? (
            <div role="alert" className="py-10 text-center">
              <p className="text-xs font-semibold text-red-700">
                Could not load ship photos.
              </p>
              <button
                type="button"
                onClick={() => detailsQuery.refetch()}
                className="mt-3 rounded-xl bg-[#102c4c] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#087ea5]"
              >
                Retry
              </button>
            </div>
          ) : localImages.length === 0 ? (
            <div className="py-12 text-center text-xs text-gray-400">
              No photos added yet. Upload the first ship photo above.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {localImages.map((image, index) => {
                const imageUrl = resolveApiImageUrl(image.imageUrl);
                const isCover = index === 0;
                return (
                  <div
                    key={image.id}
                    className={`flex flex-col justify-between overflow-hidden rounded-2xl border bg-white shadow-xs transition ${
                      isCover
                        ? "border-[#b5d5e0] ring-2 ring-[#e1f6fa]/70"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#e5f6fb]">
                      <SafeImage
                        src={imageUrl}
                        alt={`${ship.name} photo ${index + 1}`}
                        fill
                        sizes="(max-width: 640px) 50vw, 33vw"
                        className="object-cover"
                        unoptimized
                        placeholderSize="sm"
                      />
                      {isCover && (
                        <span className="absolute left-2.5 top-2.5 rounded-md bg-[#102c4c] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#e1f6fa] shadow-sm">
                          Cover Photo
                        </span>
                      )}
                      <span className="absolute right-2.5 top-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-[10px] font-bold text-white backdrop-blur-xs">
                        {index + 1}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-1 border-t border-gray-100 bg-[#f7fcfd]/40 p-2.5">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleShiftOrder(index, "previous")}
                          disabled={index === 0 || isBusy}
                          title="Move left"
                          className="cursor-pointer rounded-lg border border-gray-200 bg-white p-1.5 text-gray-600 transition hover:text-[#102c4c] disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <FiArrowLeft className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleShiftOrder(index, "next")}
                          disabled={index === localImages.length - 1 || isBusy}
                          title="Move right"
                          className="cursor-pointer rounded-lg border border-gray-200 bg-white p-1.5 text-gray-600 transition hover:text-[#102c4c] disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <FiArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDelete(image.id)}
                        disabled={isBusy}
                        title="Delete photo"
                        aria-label={`Delete photo ${index + 1}`}
                        className="cursor-pointer rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                      >
                        {deletingId === image.id ? (
                          <FiLoader className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <FiTrash2 className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {isOrderDirty && (
          <div className="flex shrink-0 items-center justify-between gap-3 border-t border-gray-100 bg-[#f7fcfd] p-4">
            <span className="text-xs font-medium text-[#102c4c]">
              Photo order changed. Save it?
            </span>
            <button
              type="button"
              onClick={handleSaveOrder}
              disabled={isBusy}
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
        )}
      </div>
    </div>
  );
}
