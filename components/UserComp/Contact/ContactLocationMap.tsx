"use client";

import { FiExternalLink, FiMapPin } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useSiteSettings } from "@/features/settings/useSettings";
import { getContactMapSettings } from "@/shared/utils/contactMapSettings";

export default function ContactLocationMap() {
  const { dictionary: dict } = useLocale();
  const m = dict.contact.map;
  const settings = useSiteSettings();
  const location = getContactMapSettings(settings);
  const displayLocation = location.address || m.regionLabel;
  const coordinates =
    location.latitude !== null && location.longitude !== null
      ? `${location.latitude.toFixed(5)}, ${location.longitude.toFixed(5)}`
      : "";

  return (
    <section className="rounded-[24px] border border-[#e1f6fa] bg-white p-6 sm:p-9 lg:p-10">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-[family-name:var(--font-cormorant)] text-3xl font-bold leading-tight tracking-tight text-[#102c4c] sm:text-4xl lg:text-[40px]">
            {m.heading}
          </h2>
          <p className="mt-1 font-[family-name:var(--font-lato)] text-sm text-[#102c4c]/70">
            {displayLocation}
          </p>
        </div>
        {location.mapsUrl && (
          <a
            href={location.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#e1f6fa] px-4 py-2 font-[family-name:var(--font-lato)] text-xs font-semibold text-[#102c4c] transition-colors hover:border-[#102c4c] hover:bg-[#f1fafb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087ea5] sm:text-sm"
          >
            <span>{m.openInMaps}</span>
            <FiExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        )}
      </div>

      {coordinates && (
        <p className="mb-4 font-[family-name:var(--font-lato)] text-xs text-[#102c4c]/65">
          {m.coordinatesLabel}: {coordinates}
        </p>
      )}

      {location.mapsEmbedUrl ? (
        <div className="relative aspect-[4/3] min-h-[240px] overflow-hidden rounded-[20px] border border-[#e1f6fa] bg-[#eaf6f8] sm:aspect-video sm:min-h-[300px]">
          <iframe
            title={m.heading}
            src={location.mapsEmbedUrl}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      ) : (
        <div className="flex min-h-[240px] flex-col items-center justify-center gap-3 rounded-[20px] bg-gradient-to-br from-[#e7f7f9] via-[#d4eff3] to-[#b8e3ea] px-6 text-center sm:min-h-[300px]">
          <FiMapPin aria-hidden="true" className="h-8 w-8 text-[#087ea5]" />
          <p className="max-w-sm font-[family-name:var(--font-lato)] text-sm leading-relaxed text-[#102c4c]/75">
            {location.hasInvalidCoordinates
              ? m.coordinatesInvalid
              : location.mapsUrl
                ? m.mapFallback
                : m.mapPending}
          </p>
        </div>
      )}
    </section>
  );
}
