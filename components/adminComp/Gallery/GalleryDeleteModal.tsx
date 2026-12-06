"use client";

import { FiAlertTriangle, FiX } from "react-icons/fi";
import { toast } from "sonner";
import { GalleryImageItem } from "@/models/gallery";
import { useDeleteGalleryImageMutation } from "@/features/gallery/useGallery";
import { extractErrorMessage } from "@/shared/utils/errorHandler";
import { useModalDismiss } from "@/shared/utils/useModalDismiss";

interface GalleryDeleteModalProps {
  image: GalleryImageItem | null;
  onClose: () => void;
}

export default function GalleryDeleteModal({ image, onClose }: GalleryDeleteModalProps) {
  const deleteMutation = useDeleteGalleryImageMutation();
  const isOpen = Boolean(image);

  useModalDismiss({
    isOpen,
    onClose: () => {
      if (!deleteMutation.isPending) onClose();
    },
  });

  if (!isOpen || !image) return null;

  const handleDelete = async () => {
    try {
      await deleteMutation.mutateAsync(image.id);
      toast.success("Gallery image deleted successfully.");
      onClose();
    } catch (error) {
      toast.error(extractErrorMessage(error, "Failed to delete gallery image."));
    }
  };

  return (
    <div role="dialog" aria-modal="true" aria-label="Confirm gallery image deletion" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#09395a]/60 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white rounded-[28px] p-6 sm:p-8 shadow-2xl border border-[#102c4c]/10 space-y-5 relative">
        <button type="button" onClick={onClose} disabled={deleteMutation.isPending} aria-label="Close modal" className="absolute top-5 right-5 p-2 rounded-xl text-gray-400 hover:text-[#102c4c] hover:bg-[#f7fcfd] transition cursor-pointer disabled:opacity-50"><FiX className="w-4 h-4" /></button>
        <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center"><FiAlertTriangle className="w-6 h-6" /></div>
        <div><h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#102c4c]">Delete Gallery Image?</h3><p className="font-[family-name:var(--font-lato)] text-xs sm:text-sm text-[#4c6577] mt-1.5 leading-relaxed">This will permanently remove the image from the shared gallery.</p></div>
        <div className="flex items-center justify-end gap-3 pt-2"><button type="button" onClick={onClose} disabled={deleteMutation.isPending} className="px-5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold uppercase tracking-wider text-[#102c4c] hover:bg-gray-50 cursor-pointer disabled:opacity-50">Cancel</button><button type="button" disabled={deleteMutation.isPending} onClick={handleDelete} className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider shadow-sm transition cursor-pointer disabled:opacity-50">{deleteMutation.isPending ? "Deleting..." : "Delete"}</button></div>
      </div>
    </div>
  );
}
