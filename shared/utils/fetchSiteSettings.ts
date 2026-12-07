import { API_BASE_URL } from "@/clientApi/apiConfig";

export type SiteSettings = Record<string, string>;

/**
 * Server-side fetch for site settings.
 * Next.js reuses the result across requests and revalidates it every five minutes.
 */
export async function fetchSiteSettings(): Promise<SiteSettings> {
  const url = `${API_BASE_URL}/api/Setting/GetAll?PageNumber=1&PageSize=100`;
  let res: Response;

  try {
    res = await fetch(url, {
      next: { revalidate: 300 },
    });
  } catch (error) {
    console.error("[site-settings] Request failed.", error);
    return {};
  }

  if (!res.ok) {
    console.error(
      `[site-settings] Request failed with HTTP ${res.status} ${res.statusText}.`
    );
    return {};
  }

  let json: unknown;
  try {
    json = await res.json();
  } catch (error) {
    console.error("[site-settings] Response was not valid JSON.", error);
    return {};
  }

  if (
    !json ||
    typeof json !== "object" ||
    !("data" in json) ||
    !Array.isArray(json.data)
  ) {
    console.error("[site-settings] Response did not contain a settings array.");
    return {};
  }

  const map: SiteSettings = {};
  for (const [index, item] of json.data.entries()) {
    if (
      !item ||
      typeof item !== "object" ||
      typeof item.key !== "string" ||
      (item.value != null && typeof item.value !== "string")
    ) {
      console.error(`[site-settings] Skipped malformed setting at index ${index}.`);
      continue;
    }

    const trimmed = item.value?.trim() ?? "";
    map[item.key] = trimmed === "#" ? "" : trimmed;
  }
  return map;
}
