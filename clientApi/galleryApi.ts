import { apiClient } from "./apiConfig";
import { ApiResponse } from "@/models/api";
import {
  GalleryImageItem,
  GalleryImageUploadPayload,
} from "@/models/gallery";

export async function getGalleryImages(): Promise<GalleryImageItem[]> {
  const response = await apiClient.get<ApiResponse<GalleryImageItem[]>>(
    "/api/Gallery/GetAllImages"
  );
  return response.data?.data || [];
}

export async function getGalleryImageById(
  id: number
): Promise<GalleryImageItem> {
  const response = await apiClient.get<ApiResponse<GalleryImageItem>>(
    `/api/Gallery/GetImageById/${id}`
  );
  return response.data.data;
}

export async function uploadGalleryImage(
  payload: GalleryImageUploadPayload
): Promise<GalleryImageItem> {
  const formData = new FormData();
  formData.append("ImageFile", payload.imageFile);
  formData.append("IsFeatured", String(payload.isFeatured));

  const response = await apiClient.post<ApiResponse<GalleryImageItem>>(
    "/api/Gallery/AddImage",
    formData
  );
  return response.data.data;
}

export async function deleteGalleryImage(id: number): Promise<void> {
  await apiClient.delete<ApiResponse<string>>(`/api/Gallery/DeleteImage/${id}`);
}

export async function toggleGalleryImageFeatured(
  id: number,
  isFeatured: boolean
): Promise<void> {
  const formData = new FormData();
  formData.append("IsFeatured", String(isFeatured));

  await apiClient.put(`/api/Gallery/UpdateImageFeature/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}
