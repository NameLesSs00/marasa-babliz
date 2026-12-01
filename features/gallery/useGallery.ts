import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  deleteGalleryImage,
  getGalleryImageById,
  getGalleryImages,
  uploadGalleryImage,
  toggleGalleryImageFeatured,
} from "@/clientApi/galleryApi";
import { GalleryImageUploadPayload } from "@/models/gallery";

export const GALLERY_QUERY_KEYS = {
  all: ["gallery"] as const,
  list: () => ["gallery", "list"] as const,
  detail: (id: number) => ["gallery", "detail", id] as const,
};

export function useGalleryImagesQuery() {
  return useQuery({
    queryKey: GALLERY_QUERY_KEYS.list(),
    queryFn: getGalleryImages,
    staleTime: 60 * 1000,
  });
}

export function useGalleryImageQuery(id: number | null) {
  return useQuery({
    queryKey: GALLERY_QUERY_KEYS.detail(id ?? 0),
    queryFn: () => getGalleryImageById(id!),
    enabled: id !== null,
  });
}

export function useUploadGalleryImageMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: GalleryImageUploadPayload) => uploadGalleryImage(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: GALLERY_QUERY_KEYS.all });
    },
  });
}

export function useDeleteGalleryImageMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteGalleryImage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: GALLERY_QUERY_KEYS.all });
    },
  });
}

export function useToggleGalleryFeaturedMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, isFeatured }: { id: number; isFeatured: boolean }) =>
      toggleGalleryImageFeatured(id, isFeatured),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: GALLERY_QUERY_KEYS.all });
    },
  });
}
