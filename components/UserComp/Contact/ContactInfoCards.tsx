"use client";

import { useState } from "react";
import { FiPhone, FiMail, FiMessageCircle } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaTelegramPlane, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { motion, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import { useLocale } from "@/shared/providers/LocaleProvider";
import {
  getWhatsAppDigits,
  toDialDigits,
  useSiteSettings,
} from "@/features/settings/useSettings";

export default function ContactInfoCards() {
  const { dictionary: dict } = useLocale();
  const c = dict.contact.cards;
  const reduced = useReducedMotion();
  const settings = useSiteSettings();

  const whatsappNumber = settings.whatsapp_number?.trim() ?? "";
  const whatsappDigits = getWhatsAppDigits(whatsappNumber);
  const whatsappNumberInvalid =
    Boolean(whatsappNumber && whatsappNumber !== "#") && !whatsappDigits;
  const phoneNumber = settings.phone_number?.trim() === "#"
    ? ""
    : settings.phone_number?.trim() ?? "";
  const phoneDigits = toDialDigits(phoneNumber);
  const configuredEmail = settings.email?.trim() ?? "";
  const email = configuredEmail === "#" ? "" : configuredEmail;

  const socialOptions = [
    { key: "facebook_url", label: "Facebook", icon: FaFacebookF },
    { key: "instagram_url", label: "Instagram", icon: FaInstagram },
    { key: "x_url", label: "X", icon: FaXTwitter },
    { key: "tiktok_url", label: "TikTok", icon: FaTiktok },
    { key: "telegram_url", label: "Telegram", icon: FaTelegramPlane },
  ].map((social) => {
    const value = settings[social.key]?.trim() ?? "";
    return {
      ...social,
      href: /^https?:\/\//i.test(value) ? value : "",
    };
  }).filter((social) => social.href);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const allContacts = [
    {
      key: "phone",
      label: c.phone,
      value: phoneNumber,
      href: `tel:+${phoneDigits}`,
      action: c.call,
      icon: <FiPhone aria-hidden="true" className="h-4 w-4" />,
      external: false,
      available: Boolean(phoneDigits),
      invalid: false,
      displayValue: phoneNumber,
    },
    {
      key: "whatsapp",
      label: c.whatsapp,
      value: whatsappNumber,
      href: `https://wa.me/${whatsappDigits}`,
      action: c.chat,
      icon: <FiMessageCircle aria-hidden="true" className="h-4 w-4" />,
      external: true,
      available: Boolean(whatsappDigits) || whatsappNumberInvalid,
      invalid: whatsappNumberInvalid,
      displayValue: whatsappNumberInvalid
        ? c.whatsappNumberInvalid
        : whatsappNumber,
    },
    {
      key: "email",
      label: c.email,
      value: email,
      href: `mailto:${email}`,
      action: c.email,
      icon: <FiMail aria-hidden="true" className="h-4 w-4" />,
      external: false,
      available: Boolean(email),
      invalid: false,
      displayValue: email,
    },
  ];
  const contacts = allContacts.filter((contact) => contact.available);

  const handleCopy = async (text: string, label: string, key: string) => {
    try {
      if (typeof navigator === "undefined" || !navigator.clipboard) {
        throw new Error("Clipboard access is unavailable");
      }

      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      toast.success(`${label} ${c.copiedToClipboard}`);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      toast.error(c.copyFailed);
    }
  };

  const cardVariant = (i: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" },
    transition: {
      duration: reduced ? 0.1 : 0.45,
      delay: reduced ? 0 : i * 0.08,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  });

  if (contacts.length === 0 && socialOptions.length === 0) {
    return null;
  }

  return (
    <section className="space-y-4" aria-label={c.sectionHeading}>
      {contacts.length > 0 && (
        <>
          <div>
            <h2
              id="contact-options-heading"
              className="font-[family-name:var(--font-cormorant)] text-3xl font-bold leading-tight text-[#102c4c] sm:text-4xl"
            >
              {c.sectionHeading}
            </h2>
            <p className="mt-1 font-[family-name:var(--font-lato)] text-sm text-[#102c4c]/70">
              {c.sectionIntro}
            </p>
          </div>

          <div
            className="grid items-stretch gap-4 sm:gap-5"
            style={{
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
            }}
          >
            {contacts.map((contact, index) => (
              <motion.div
                key={contact.key}
                {...cardVariant(index)}
                className="flex min-h-[154px] flex-col justify-between rounded-[22px] border border-[#e1f6fa] bg-white p-6 sm:p-7"
              >
                <div className="flex items-center gap-2">
                  {contact.icon}
                  <span className="font-[family-name:var(--font-lato)] text-xs font-bold uppercase tracking-[0.14em] text-[#102c4c]">
                    {contact.label}
                  </span>
                </div>

                <p className="break-all font-[family-name:var(--font-lato)] text-base font-bold leading-snug text-[#102c4c]">
                  {contact.displayValue}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  {contact.invalid ? (
                    <button
                      type="button"
                      onClick={() => toast.error(c.whatsappNumberInvalid)}
                      className="inline-flex items-center justify-center rounded-full bg-[#102c4c] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0c5675] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087ea5]"
                    >
                      {contact.action}
                    </button>
                  ) : (
                    <>
                      <a
                        href={contact.href}
                        target={contact.external ? "_blank" : undefined}
                        rel={contact.external ? "noopener noreferrer" : undefined}
                        className="inline-flex items-center justify-center rounded-full bg-[#102c4c] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0c5675] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087ea5]"
                      >
                        {contact.action}
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(contact.value, contact.label, contact.key)
                        }
                        aria-label={`${
                          copiedKey === contact.key ? c.copied : c.copy
                        } ${contact.label}`}
                        className="inline-flex items-center justify-center rounded-full bg-[#f1fafb] px-4 py-2 text-xs font-semibold text-[#102c4c] transition-colors hover:bg-[#c2e8ee] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087ea5]"
                      >
                        {copiedKey === contact.key ? c.copied : c.copy}
                      </button>
                    </>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </>
      )}

      {socialOptions.length > 0 && (
        <motion.div
          {...cardVariant(allContacts.length)}
          className="flex min-h-[150px] flex-col gap-4 rounded-[22px] border border-[#e1f6fa] bg-white p-6 sm:p-7"
        >
          <h3 className="font-[family-name:var(--font-lato)] text-xs font-bold uppercase tracking-[0.14em] text-[#102c4c]">
            {c.socialHeading}
          </h3>
          <div className="flex flex-wrap gap-2">
            {socialOptions.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${c.followOn} ${social.label}`}
                  className="inline-flex min-w-0 items-center gap-2 rounded-full bg-[#f1fafb] px-3 py-2 text-xs font-semibold text-[#102c4c] transition-colors hover:bg-[#dff6f8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087ea5]"
                >
                  <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
                  <span className="truncate">{social.label}</span>
                </a>
              );
            })}
          </div>
        </motion.div>
      )}
    </section>
  );
}
