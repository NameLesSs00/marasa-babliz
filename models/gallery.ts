export interface GalleryImageItem {
  id: number;
  imageUrl: string;
  isFeatured: boolean;
}

export interface GalleryImageUploadPayload {
  imageFile: File;
  isFeatured: boolean;
}
