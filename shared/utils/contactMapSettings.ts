export interface ContactMapSettings {
  address: string;
  mapsUrl: string;
  mapsEmbedUrl: string;
  latitude: number | null;
  longitude: number | null;
  hasInvalidCoordinates: boolean;
}

export function getContactMapSettings(
  settings: Record<string, string>
): ContactMapSettings {
  const getSetting = (key: string) => {
    const value = settings[key]?.trim() ?? "";
    return value === "#" ? "" : value;
  };
  const latitudeValue = getSetting("latitude");
  const longitudeValue = getSetting("longitude");
  const latitude = Number(latitudeValue);
  const longitude = Number(longitudeValue);
  const hasCoordinates = Boolean(latitudeValue || longitudeValue);
  const hasValidCoordinates =
    Boolean(latitudeValue && longitudeValue) &&
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180;

  return {
    address: getSetting("address"),
    mapsUrl: hasValidCoordinates
      ? `https://www.google.com/maps?q=${latitude},${longitude}`
      : getSetting("google_maps_url"),
    mapsEmbedUrl: hasValidCoordinates
      ? `https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`
      : getSetting("google_maps_embed_url"),
    latitude: hasValidCoordinates ? latitude : null,
    longitude: hasValidCoordinates ? longitude : null,
    hasInvalidCoordinates: hasCoordinates && !hasValidCoordinates,
  };
}
