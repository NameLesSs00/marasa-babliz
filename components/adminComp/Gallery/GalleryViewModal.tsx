"use client";

import { FiX, FiTrash2, FiStar } from "react-icons/fi";
import { GalleryImageItem } from "@/models/gallery";
import SafeImage from "@/shared/components/SafeImage";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";

interface GalleryViewModalProps {
  image: GalleryImageItem | null;
  onClose: () => void;
  onDelete: (image: GalleryImageItem) => void;
  onToggleFeatured: (image: GalleryImageItem) => void;
}

export default function GalleryViewModal({
  image,
  onClose,
  onDelete,
  onToggleFeatured,
}: GalleryViewModalProps) {
  if (!image) return null;

  const fullImageUrl = resolveApiImageUrl(image.imageUrl);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#102c4c]/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 p-4 bg-white border-b border-gray-100">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-bold text-[#102c4c]">
            Gallery Image
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-[#4c6577] hover:text-[#102c4c] hover:bg-gray-100 transition cursor-pointer"
            aria-label="Close modal"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-180px)]">
          <div className="relative w-full bg-[#102c4c]/5">
            <SafeImage
              src={fullImageUrl}
              alt="Gallery image"
              width={1200}
              height={800}
              className="w-full h-auto object-contain max-h-[70vh]"
              unoptimized
            />
          </div>
        </div>

        <div className="sticky bottom-0 flex items-center justify-between gap-3 p-4 bg-white border-t border-gray-100">
          <button
            type="button"
            onClick={() => onToggleFeatured(image)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              image.isFeatured
                ? "bg-[#e1f6fa] text-[#102c4c] hover:bg-[#e1f6fa]/80"
                : "border border-[#102c4c]/20 bg-white hover:bg-[#f7fcfd] text-[#102c4c]"
            }`}
          >
            <FiStar className={`w-4 h-4 ${image.isFeatured ? "fill-[#102c4c]" : ""}`} />
            <span>{image.isFeatured ? "Featured" : "Mark as Featured"}</span>
          </button>

          <button
            type="button"
            onClick={() => onDelete(image)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-xs font-semibold transition cursor-pointer"
          >
            <FiTrash2 className="w-4 h-4" />
            <span>Delete</span>
          </button>
        </div>
      </div>
    </div>
  );
}
