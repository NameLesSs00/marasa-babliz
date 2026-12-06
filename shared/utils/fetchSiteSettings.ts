import { API_BASE_URL } from "@/clientApi/apiConfig";

export type SiteSettings = Record<string, string>;

/**
 * Server-side fetch for site settings.
 * Next.js reuses the result across requests and revalidates it every five minutes.
 */
export async function fetchSiteSettings(): Promise<SiteSettings> {
  try {
    const url = `${API_BASE_URL}/api/Setting/GetAll?PageNumber=1&PageSize=100`;

    const res = await fetch(url, {
      next: { revalidate: 300 },
    });

    if (!res.ok) return {};

    const json = await res.json();
    const items: Array<{ key: string; value?: string }> = json?.data ?? [];

    const map: SiteSettings = {};
    for (const item of items) {
      const trimmed = item.value?.trim() ?? "";
      map[item.key] = trimmed === "#" ? "" : trimmed;
    }
    return map;
  } catch {
    return {};
  }
}
