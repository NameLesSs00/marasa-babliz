"use client";

import { useMemo, useState } from "react";
import { FiImage, FiSearch, FiStar, FiTrash2, FiUploadCloud, FiEye } from "react-icons/fi";
import { toast } from "sonner";
import AdminShell from "@/components/adminComp/Common/AdminShell";
import SafeImage from "@/shared/components/SafeImage";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import { GalleryImageItem } from "@/models/gallery";
import { useGalleryImagesQuery, useToggleGalleryFeaturedMutation } from "@/features/gallery/useGallery";
import GalleryDeleteModal from "./GalleryDeleteModal";
import GalleryUploadDrawer from "./GalleryUploadDrawer";
import GalleryViewModal from "./GalleryViewModal";
import { extractErrorMessage } from "@/shared/utils/errorHandler";

type FeaturedFilter = "all" | "featured" | "standard";

const filters: Array<{ id: FeaturedFilter; label: string }> = [
  { id: "all", label: "All Photos" },
  { id: "featured", label: "Featured Only" },
  { id: "standard", label: "Standard Photos" },
];

export default function AdminGalleryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [featuredFilter, setFeaturedFilter] = useState<FeaturedFilter>("all");
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [deletingItem, setDeletingItem] = useState<GalleryImageItem | null>(null);
  const [viewingItem, setViewingItem] = useState<GalleryImageItem | null>(null);
  const { data: images = [], isLoading, isError, refetch } = useGalleryImagesQuery();
  const toggleFeaturedMutation = useToggleGalleryFeaturedMutation();

  const filteredImages = useMemo(() => {
    const search = searchQuery.trim().toLowerCase();
    return images.filter((image) => {
      const matchesSearch = !search || image.imageUrl.toLowerCase().includes(search);
      const matchesFeatured = featuredFilter === "all" ||
        (featuredFilter === "featured" && image.isFeatured) ||
        (featuredFilter === "standard" && !image.isFeatured);
      return matchesSearch && matchesFeatured;
    });
  }, [featuredFilter, images, searchQuery]);

  const handleToggleFeatured = async (image: GalleryImageItem) => {
    try {
      await toggleFeaturedMutation.mutateAsync({
        id: image.id,
        isFeatured: !image.isFeatured,
      });
      toast.success(
        image.isFeatured
          ? "Image unmarked as featured"
          : "Image marked as featured"
      );
    } catch (error) {
      toast.error(extractErrorMessage(error, "Failed to update featured status"));
    }
  };

  return (
    <AdminShell
      eyebrow="Media Assets"
      title="Media & Photo Gallery"
      subtitle="Upload, feature, and organize photography for future site use."
      action={
        <button
          type="button"
          onClick={() => setIsUploadOpen(true)}
          className="inline-flex items-center gap-2 bg-[#102c4c] hover:bg-[#087ea5] text-white px-5 py-2.5 rounded-xl font-[family-name:var(--font-lato)] text-xs font-bold uppercase tracking-wider transition shadow-sm cursor-pointer"
        >
          <FiUploadCloud className="w-4 h-4 text-[#087ea5]" />
          <span>Upload Image</span>
        </button>
      }
    >
      <div className="space-y-6">
        <div className="bg-white rounded-[20px] p-4 sm:p-5 shadow-[0px_4px_20px_0px_rgba(0,0,0,0.04)] border border-[#102c4c]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search images by filename or URL..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-[#f7fcfd]/50 text-xs sm:text-sm text-[#102c4c] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 focus:border-[#102c4c]"
            />
            <FiSearch className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>
          <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setFeaturedFilter(filter.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  featuredFilter === filter.id
                    ? "bg-[#102c4c] text-white"
                    : "text-[#102c4c]/70 hover:bg-[#f7fcfd]"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {isLoading && <GallerySkeleton />}
        {!isLoading && isError && <GalleryError onRetry={() => refetch()} />}
        {!isLoading && !isError && images.length === 0 && (
          <GalleryEmpty onUpload={() => setIsUploadOpen(true)} />
        )}
        {!isLoading && !isError && images.length > 0 && filteredImages.length === 0 && (
          <div className="bg-white rounded-2xl border border-[#102c4c]/10 p-10 text-center text-sm font-semibold text-[#102c4c]/70">
            No gallery images match the current filters.
          </div>
        )}
        {!isLoading && !isError && filteredImages.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredImages.map((image) => (
              <article
                key={image.id}
                className="bg-white rounded-2xl border border-[#102c4c]/10 overflow-hidden shadow-2xs group"
              >
                <div className="relative h-52 bg-[#102c4c]/5 cursor-pointer" onClick={() => setViewingItem(image)}>
                  <SafeImage
                    src={resolveApiImageUrl(image.imageUrl)}
                    alt="Gallery image"
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition group-hover:scale-105"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-[#102c4c]/0 group-hover:bg-[#102c4c]/40 transition flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition transform scale-90 group-hover:scale-100">
                      <div className="w-12 h-12 rounded-full bg-white text-[#102c4c] flex items-center justify-center shadow-lg">
                        <FiEye className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                  {image.isFeatured && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#102c4c]/90 text-white text-[11px] font-bold">
                      <FiStar className="w-3.5 h-3.5 text-[#087ea5]" />
                      Featured
                    </span>
                  )}
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <p className="min-w-0 text-xs text-[#102c4c]/60 truncate" title={image.imageUrl}>
                    {image.imageUrl.split("/").pop() || "Image"}
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setDeletingItem(image);
                    }}
                    aria-label="Delete gallery image"
                    className="shrink-0 p-2 rounded-lg bg-red-50 hover:bg-red-600 text-red-600 hover:text-white transition-colors cursor-pointer"
                  >
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
      <GalleryUploadDrawer isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} />
      <GalleryViewModal
        image={viewingItem}
        onClose={() => setViewingItem(null)}
        onDelete={(image) => {
          setViewingItem(null);
          setDeletingItem(image);
        }}
        onToggleFeatured={handleToggleFeatured}
      />
      <GalleryDeleteModal image={deletingItem} onClose={() => setDeletingItem(null)} />
    </AdminShell>
  );
}

function GallerySkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {[1, 2, 3].map((index) => (
        <div
          key={index}
          className="h-64 rounded-2xl bg-white border border-[#102c4c]/10 animate-pulse"
        />
      ))}
    </div>
  );
}

function GalleryError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="bg-white rounded-2xl border border-red-200 p-8 text-center space-y-3">
      <p className="text-sm font-semibold text-red-700">
        Failed to load gallery images.
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="px-4 py-2 rounded-xl bg-[#102c4c] text-white text-sm font-semibold hover:bg-[#0c5675] transition-colors cursor-pointer"
      >
        Try Again
      </button>
    </div>
  );
}

function GalleryEmpty({ onUpload }: { onUpload: () => void }) {
  return (
    <div className="bg-white rounded-[24px] sm:rounded-[28px] p-10 sm:p-16 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04)] border border-[#102c4c]/10 text-center flex flex-col items-center">
      <div className="w-16 h-16 rounded-2xl bg-[#102c4c]/5 text-[#102c4c] flex items-center justify-center mb-4">
        <FiImage className="w-8 h-8" />
      </div>
      <h2 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl font-bold text-[#102c4c]">
        Gallery is Empty
      </h2>
      <p className="font-[family-name:var(--font-lato)] text-xs sm:text-sm text-[#4c6577] max-w-md mt-2 mb-6">
        Upload a photograph to begin building the gallery.
      </p>
      <button
        type="button"
        onClick={onUpload}
        className="inline-flex items-center gap-2 bg-[#f7fcfd] hover:bg-[#102c4c] text-[#102c4c] hover:text-white px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition cursor-pointer border border-[#102c4c]/10"
      >
        <FiUploadCloud className="w-4 h-4" />
        <span>Upload First Image</span>
      </button>
    </div>
  );
}
