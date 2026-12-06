export const SHIP_LANGUAGE_CODES = ["en", "fr", "ru", "ro", "it"] as const;

export type ShipLanguageCode = (typeof SHIP_LANGUAGE_CODES)[number];

export interface ShipLocalizedText {
  en: string;
  fr: string;
  ru: string;
  ro: string;
  it: string;
}

export function createEmptyShipLocalizedText(): ShipLocalizedText {
  return {
    en: "",
    fr: "",
    ru: "",
    ro: "",
    it: "",
  };
}

export function normalizeShipLocalizedText(
  text: ShipLocalizedText
): ShipLocalizedText {
  const en = text.en.trim();
  return {
    en,
    fr: text.fr.trim() || en,
    ru: text.ru.trim() || en,
    ro: text.ro.trim() || en,
    it: text.it.trim() || en,
  };
}

export interface ShipFacilityApiItem {
  id: string;
  name: string;
  icon: string;
  values: string[];
  order: number;
}

export interface ShipImageApiItem {
  id: string;
  shipId: string;
  imageUrl: string;
  order: number;
}

export interface ShipApiItem {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  facilities: ShipFacilityApiItem[];
  images: ShipImageApiItem[];
}

export interface ShipFacilityInput {
  id?: string;
  name: ShipLocalizedText;
  icon: string;
  values: ShipLocalizedText[];
  order: number;
}

export interface ShipListQueryParams {
  pageNumber?: number;
  pageSize?: number;
  search?: string;
  language?: string;
}

export interface CreateShipPayload {
  name: ShipLocalizedText;
  description: ShipLocalizedText;
  facilities: ShipFacilityInput[];
}

export interface UpdateShipPayload extends CreateShipPayload {
  id: string;
}

export interface ShipFacilityOrder {
  id: string;
  order: number;
}

export interface ShipImageOrder {
  imageId: string;
  order: number;
}

export interface ShipMultiLangDetails {
  id: string;
  name: ShipLocalizedText;
  description: ShipLocalizedText;
  facilities: ShipFacilityInput[];
  images: ShipImageApiItem[];
  createdAt: string;
  updatedAt: string;
}
