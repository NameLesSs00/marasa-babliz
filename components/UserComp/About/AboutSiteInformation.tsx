"use client";

import {
  FiAtSign,
  FiMapPin,
  FiMessageCircle,
  FiPhone,
} from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaTelegramPlane, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { useLocale } from "@/shared/providers/LocaleProvider";
import {
  getWhatsAppDigits,
  toDialDigits,
  useSiteSettings,
} from "@/features/settings/useSettings";
import { getContactMapSettings } from "@/shared/utils/contactMapSettings";

export default function AboutSiteInformation() {
  const { dictionary: dict } = useLocale();
  const labels = dict.about.siteInfo;
  const settings = useSiteSettings();
  const location = getContactMapSettings(settings);

  const getSetting = (key: string) => {
    const value = settings[key]?.trim() ?? "";
    return value === "#" ? "" : value;
  };

  const phone = getSetting("phone_number");
  const phoneDigits = toDialDigits(phone);
  const whatsapp = getSetting("whatsapp_number");
  const whatsappDigits = getWhatsAppDigits(whatsapp);
  const concierge = getSetting("whatsapp_concierge_number");
  const conciergeDigits = getWhatsAppDigits(concierge);
  const email = getSetting("email");

  const details = [
    {
      label: labels.phone,
      value: phoneDigits ? phone : "",
      href: phoneDigits ? `tel:+${phoneDigits}` : "",
      icon: FiPhone,
    },
    {
      label: labels.whatsapp,
      value: whatsappDigits ? whatsapp : "",
      href: whatsappDigits ? `https://wa.me/${whatsappDigits}` : "",
      icon: FiMessageCircle,
    },
    {
      label: labels.concierge,
      value: conciergeDigits ? concierge : "",
      href: conciergeDigits ? `https://wa.me/${conciergeDigits}` : "",
      icon: FiMessageCircle,
    },
    {
      label: labels.email,
      value: email,
      href: email ? `mailto:${email}` : "",
      icon: FiAtSign,
    },
    {
      label: labels.address,
      value: location.address,
      href: "",
      icon: FiMapPin,
    },
    {
      label: labels.coordinates,
      value:
        location.latitude !== null && location.longitude !== null
          ? `${location.latitude.toFixed(5)}, ${location.longitude.toFixed(5)}`
          : "",
      href: "",
      icon: FiMapPin,
    },
  ];

  const socials = [
    { key: "facebook_url", label: "Facebook", icon: FaFacebookF },
    { key: "instagram_url", label: "Instagram", icon: FaInstagram },
    { key: "x_url", label: "X", icon: FaXTwitter },
    { key: "tiktok_url", label: "TikTok", icon: FaTiktok },
    { key: "telegram_url", label: "Telegram", icon: FaTelegramPlane },
  ]
    .map((social) => {
      const value = getSetting(social.key);
      return {
        ...social,
        href: /^https:\/\//i.test(value) ? value : "",
      };
    })
    .filter((social) => social.href);

  return (
    <section id="contact-details" className="scroll-mt-24">
      <div className="rounded-[28px] border border-[#d6eaf0] bg-white p-6 sm:p-8 lg:p-10">
        <div className="mb-7">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#087ea5]">
            {labels.eyebrow}
          </p>
          <h2 className="font-[family-name:var(--font-cormorant)] text-3xl font-bold tracking-tight text-[#102c4c] sm:text-4xl lg:text-[42px]">
            {labels.heading}
          </h2>
          <p className="mt-3 max-w-3xl font-[family-name:var(--font-lato)] text-sm leading-relaxed text-[#344b5f] sm:text-base">
            {labels.description}
          </p>
        </div>

        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {details.map((detail) => {
            const Icon = detail.icon;
            return (
              <div
                key={detail.label}
                className="min-w-0 rounded-2xl border border-[#d6eaf0] bg-[#f7fcfd] p-4 sm:p-5"
              >
                <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#4c6577]">
                  <Icon aria-hidden="true" className="h-4 w-4 text-[#087ea5]" />
                  {detail.label}
                </dt>
                <dd className="mt-2 break-all font-[family-name:var(--font-lato)] text-sm font-semibold text-[#102c4c]">
                  {detail.value ? (
                    detail.href ? (
                      <a
                        href={detail.href}
                        target={detail.href.startsWith("https://") ? "_blank" : undefined}
                        rel={
                          detail.href.startsWith("https://")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="underline decoration-[#087ea5]/40 underline-offset-4 hover:text-[#087ea5]"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      detail.value
                    )
                  ) : (
                    <span className="font-normal italic text-[#4c6577]">
                      {labels.notSet}
                    </span>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-2xl border border-[#d6eaf0] bg-[#f7fcfd] p-4 sm:p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#102c4c]">
                {labels.mapHeading}
              </h3>
              {location.mapsUrl && (
                <a
                  href={location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-[#087ea5] underline underline-offset-4"
                >
                  {labels.openMap}
                </a>
              )}
            </div>
            {location.mapsEmbedUrl ? (
              <iframe
                title={labels.mapHeading}
                src={location.mapsEmbedUrl}
                className="h-64 w-full rounded-xl border-0 sm:h-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <p className="rounded-xl bg-white px-4 py-8 text-center text-sm italic text-[#4c6577]">
                {labels.notSet}
              </p>
            )}
          </div>

          {socials.length > 0 && (
            <div className="rounded-2xl border border-[#d6eaf0] bg-[#f7fcfd] p-4 sm:p-5">
              <h3 className="mb-4 font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#102c4c]">
                {labels.socialHeading}
              </h3>
              <div className="flex flex-wrap gap-2">
                {socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.key}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${labels.followOn} ${social.label}`}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-sm font-semibold text-[#102c4c] transition-colors hover:bg-[#e1f6fa]"
                    >
                      <Icon aria-hidden="true" className="h-4 w-4" />
                      {social.label}
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
