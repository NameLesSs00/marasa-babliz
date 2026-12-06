import { ApiResponse } from "@/models/api";
import {
  CreateShipPayload,
  SHIP_LANGUAGE_CODES,
  ShipApiItem,
  ShipFacilityOrder,
  ShipImageApiItem,
  ShipImageOrder,
  ShipListQueryParams,
  ShipMultiLangDetails,
  ShipLocalizedText,
  UpdateShipPayload,
  createEmptyShipLocalizedText,
} from "@/models/ship";
import { apiClient, getActiveLanguage } from "./apiConfig";

type ShipLanguageResult = Partial<
  Record<(typeof SHIP_LANGUAGE_CODES)[number], ShipApiItem | null>
>;

export async function getShips(
  params?: ShipListQueryParams
): Promise<ShipApiItem[]> {
  const requestedLanguage = params?.language?.toLowerCase();
  const shipLanguage = SHIP_LANGUAGE_CODES.find(
    (language) => language === requestedLanguage
  );
  const queryParams: Record<string, string | number> = {
    Language: shipLanguage?.toUpperCase() ?? getActiveLanguage(),
  };

  if (params?.pageNumber !== undefined) {
    queryParams.PageNumber = params.pageNumber;
  }
  if (params?.pageSize !== undefined) {
    queryParams.PageSize = params.pageSize;
  }
  if (params?.search?.trim()) {
    queryParams.Search = params.search.trim();
  }

  const response = await apiClient.get<ApiResponse<ShipApiItem[]>>(
    "/api/Ships",
    { params: queryParams }
  );
  return response.data?.data || [];
}

export async function getShipById(
  id: string,
  language = "en"
): Promise<ShipApiItem> {
  const response = await apiClient.get<ApiResponse<ShipApiItem>>(
    `/api/Ships/${id}`,
    { params: { language: language.toLowerCase() } }
  );
  return response.data.data;
}

export async function getShipAllLanguages(
  id: string
): Promise<ShipMultiLangDetails> {
  const results = await Promise.allSettled(
    SHIP_LANGUAGE_CODES.map((language) => getShipById(id, language))
  );
  const languageMap: ShipLanguageResult = {};

  SHIP_LANGUAGE_CODES.forEach((language, index) => {
    const result = results[index];
    languageMap[language] =
      result.status === "fulfilled" ? result.value : null;
  });

  const english = languageMap.en;
  if (!english) {
    throw new Error(`Failed to load English ship details for ID ${id}`);
  }

  const getLocalizedText = (
    field: "name" | "description"
  ): ShipLocalizedText => ({
    en: languageMap.en?.[field] || "",
    fr: languageMap.fr?.[field] || "",
    ru: languageMap.ru?.[field] || "",
    ro: languageMap.ro?.[field] || "",
    it: languageMap.it?.[field] || "",
  });

  const facilitiesById = new Map<string, ShipMultiLangDetails["facilities"][number]>();
  SHIP_LANGUAGE_CODES.forEach((language) => {
    languageMap[language]?.facilities?.forEach((facility, facilityIndex) => {
      let entry = facilitiesById.get(facility.id);
      if (!entry) {
        entry = {
          id: facility.id,
          name: createEmptyShipLocalizedText(),
          icon: facility.icon || "star",
          values: [],
          order: facility.order ?? facilityIndex,
        };
        facilitiesById.set(facility.id, entry);
      }

      entry.name[language] = facility.name || "";
      facility.values?.forEach((value, valueIndex) => {
        if (!entry.values[valueIndex]) {
          entry.values[valueIndex] = createEmptyShipLocalizedText();
        }
        entry.values[valueIndex][language] = value || "";
      });
    });
  });

  return {
    id: english.id,
    name: getLocalizedText("name"),
    description: getLocalizedText("description"),
    facilities: Array.from(facilitiesById.values()).sort(
      (a, b) => a.order - b.order
    ),
    images: english.images || [],
    createdAt: english.createdAt,
    updatedAt: english.updatedAt,
  };
}

export async function createShip(
  payload: CreateShipPayload
): Promise<ShipApiItem> {
  const response = await apiClient.post<ApiResponse<ShipApiItem>>(
    "/api/Ships",
    payload
  );
  return response.data.data;
}

export async function updateShip(
  payload: UpdateShipPayload
): Promise<ShipApiItem> {
  const response = await apiClient.put<ApiResponse<ShipApiItem>>(
    `/api/Ships/${payload.id}`,
    payload
  );
  return response.data.data;
}

export async function deleteShip(id: string): Promise<void> {
  await apiClient.delete(`/api/Ships/${id}`);
}

export async function reorderShipFacilities(
  shipId: string,
  facilityOrders: ShipFacilityOrder[]
): Promise<ShipApiItem> {
  const response = await apiClient.put<ApiResponse<ShipApiItem>>(
    `/api/Ships/${shipId}/facilities/reorder`,
    { facilityOrders }
  );
  return response.data.data;
}

export async function uploadShipImages(
  shipId: string,
  files: File[]
): Promise<ShipImageApiItem[]> {
  if (files.length === 0) {
    return [];
  }

  const formData = new FormData();
  files.forEach((file) => formData.append("files", file));

  const response = await apiClient.post<ApiResponse<ShipImageApiItem[]>>(
    `/api/Ships/${shipId}/images`,
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return response.data.data;
}

export async function deleteShipImage(
  shipId: string,
  imageId: string
): Promise<void> {
  await apiClient.delete(`/api/Ships/${shipId}/images/${imageId}`);
}

export async function reorderShipImages(
  shipId: string,
  imageOrders: ShipImageOrder[]
): Promise<void> {
  await apiClient.put(`/api/Ships/${shipId}/images/reorder`, { imageOrders });
}
