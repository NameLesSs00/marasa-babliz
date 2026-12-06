import { API_BASE_URL } from "@/clientApi/apiConfig";
import { HeroImageItem } from "@/models/heroImage";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";

/**
 * Server-side fetch for homepage hero images.
 * Revalidates every 60 seconds so admin updates appear promptly without stale cache.
 */
export async function fetchHeroImages(locale?: string): Promise<HeroImageItem[]> {
  try {
    const language = localeToBackendLanguage(locale);
    const url = `${API_BASE_URL}/api/HeroImage/GetAll?PageNumber=1&PageSize=20`;

    const res = await fetch(url, {
      next: { revalidate: 60 },
      headers: {
        "Accept-Language": language.toLowerCase(),
      },
    });

    if (!res.ok) return [];

    const json = await res.json();
    const items: HeroImageItem[] = Array.isArray(json?.data) ? json.data : [];
    return [...items].sort((a, b) => a.displayOrder - b.displayOrder);
  } catch {
    return [];
  }
}
