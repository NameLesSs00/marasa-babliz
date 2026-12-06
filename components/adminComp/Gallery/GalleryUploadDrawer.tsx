"use client";

import { useEffect, useState } from "react";
import { FiCheck, FiUploadCloud } from "react-icons/fi";
import { toast } from "sonner";
import AdminDrawer from "@/components/adminComp/Common/AdminDrawer";
import SafeImage from "@/shared/components/SafeImage";
import { useUploadGalleryImageMutation } from "@/features/gallery/useGallery";
import { extractErrorMessage } from "@/shared/utils/errorHandler";

interface GalleryUploadDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function GalleryUploadDrawer({ isOpen, onClose }: GalleryUploadDrawerProps) {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isFeatured, setIsFeatured] = useState(false);
  const uploadMutation = useUploadGalleryImageMutation();

  useEffect(() => {
    if (!isOpen) {
      setImageFile(null);
      setIsFeatured(false);
      setPreviewUrl("");
    }
  }, [isOpen]);

  useEffect(() => () => {
    if (previewUrl.startsWith("blob:")) URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please choose a valid image file.");
      return;
    }
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!imageFile) {
      toast.error("Please select an image to upload.");
      return;
    }
    try {
      await uploadMutation.mutateAsync({ imageFile, isFeatured });
      toast.success("Gallery image uploaded successfully.");
      onClose();
    } catch (error) {
      toast.error(extractErrorMessage(error, "Failed to upload gallery image."));
    }
  };

  const isPending = uploadMutation.isPending;

  return (
    <AdminDrawer
      isOpen={isOpen}
      onClose={onClose}
      disableClose={isPending}
      eyebrow="Media Assets"
      title="Upload Image"
      subtitle="Add a photograph to the shared gallery."
      footer={<div className="flex items-center justify-end gap-3"><button type="button" onClick={onClose} disabled={isPending} className="px-4 py-2.5 rounded-xl border border-gray-300 text-sm font-semibold text-[#102c4c]/80 hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-50">Cancel</button><button type="submit" form="gallery-upload-form" disabled={isPending} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#102c4c] hover:bg-[#0c5675] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"><FiCheck className="w-4 h-4" /><span>{isPending ? "Uploading..." : "Upload Image"}</span></button></div>}
    >
      <form id="gallery-upload-form" onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#102c4c]/70 mb-2">Image <span className="text-red-500">*</span></label>
          <label className="block relative rounded-2xl border-2 border-dashed border-[#102c4c]/20 hover:border-[#e1f6fa] bg-[#f7fcfd]/60 transition-colors cursor-pointer overflow-hidden">
            <input type="file" accept="image/*" onChange={handleFileChange} className="sr-only" />
            {previewUrl ? <div className="relative h-56 w-full"><SafeImage src={previewUrl} alt="Gallery upload preview" fill sizes="500px" className="object-cover" unoptimized /><div className="absolute inset-0 bg-black/35 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold gap-2"><FiUploadCloud className="w-4 h-4" /><span>Click to replace image</span></div></div> : <div className="py-12 px-4 text-center space-y-2"><FiUploadCloud className="w-8 h-8 text-[#102c4c]/40 mx-auto" /><p className="text-xs font-semibold text-[#102c4c]">Click to choose an image</p><p className="text-[11px] text-[#102c4c]/50">Image files only</p></div>}
          </label>
          {imageFile && <p className="mt-2 text-xs text-[#102c4c]/60 truncate">{imageFile.name}</p>}
        </div>
        <label className="flex items-center gap-2.5 cursor-pointer"><input type="checkbox" checked={isFeatured} onChange={(event) => setIsFeatured(event.target.checked)} className="w-4 h-4 rounded border-gray-300 text-[#102c4c]" /><span className="text-xs font-semibold text-[#102c4c]">Mark as featured gallery image</span></label>
      </form>
    </AdminDrawer>
  );
}
