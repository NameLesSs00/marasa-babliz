"use client";

import { useState } from "react";
import { FiArrowRight, FiChevronDown, FiMail } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { toast } from "sonner";
import { useLocale } from "@/shared/providers/LocaleProvider";
import {
  getWhatsAppDigits,
  useSiteSettings,
} from "@/features/settings/useSettings";

export default function ContactForm() {
  const { dictionary: dict } = useLocale();
  const f = dict.contact.form;
  const settings = useSiteSettings();
  const whatsappDigits = getWhatsAppDigits(settings.whatsapp_number);
  const configuredEmail = settings.email?.trim() ?? "";
  const email = configuredEmail === "#" ? "" : configuredEmail;

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subjectIndex: 0,
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error(f.errorRequired);
      return;
    }

    const selectedSubject =
      f.subjects[formData.subjectIndex] || f.subjects[0] || f.subject;
    const textLines = [
      f.inquiryTitle,
      "",
      `${f.fullName}: ${formData.fullName.trim()}`,
      `${f.email}: ${formData.email.trim()}`,
      `${f.phoneWhatsApp}: ${formData.phone.trim() || f.notProvided}`,
      `${f.subject}: ${selectedSubject}`,
      "",
      `${f.message}:`,
      formData.message.trim(),
    ];

    if (whatsappDigits) {
      const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
        textLines.join("\n")
      )}`;
      const whatsappWindow = window.open(whatsappUrl, "_blank");

      if (!whatsappWindow) {
        toast.error(f.popupBlocked);
        return;
      }

      whatsappWindow.opener = null;
      toast.success(f.whatsappOpened);
      return;
    }

    if (email) {
      const emailSubject = encodeURIComponent(selectedSubject);
      const emailBody = encodeURIComponent(textLines.join("\n"));
      window.location.href = `mailto:${email}?subject=${emailSubject}&body=${emailBody}`;
      return;
    }

    toast.error(f.unavailableMessage);
  };

  if (!whatsappDigits && !email) {
    return (
      <div className="rounded-[24px] border border-[#e1f6fa] bg-white p-6 sm:p-9 lg:p-10">
        <h2 className="mb-2 font-[family-name:var(--font-cormorant)] text-3xl font-bold leading-tight tracking-tight text-[#102c4c] sm:text-4xl lg:text-[40px]">
          {f.heading}
        </h2>
        <p className="mb-6 max-w-xl font-[family-name:var(--font-lato)] text-sm leading-relaxed text-[#102c4c]/70">
          {f.intro}
        </p>
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl bg-[#f1fafb] p-4 font-[family-name:var(--font-lato)] text-sm leading-relaxed text-[#102c4c]"
        >
          <FiMail
            aria-hidden="true"
            className="mt-0.5 h-5 w-5 shrink-0 text-[#087ea5]"
          />
          <span>{f.unavailableMessage}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[24px] border border-[#e1f6fa] bg-white p-6 sm:p-9 lg:p-10">
      <div>
        <h2 className="mb-2 font-[family-name:var(--font-cormorant)] text-3xl font-bold leading-tight tracking-tight text-[#102c4c] sm:text-4xl lg:text-[40px]">
          {f.heading}
        </h2>
        <p className="mb-6 max-w-xl font-[family-name:var(--font-lato)] text-sm leading-relaxed text-[#102c4c]/70">
          {f.intro}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          <div>
            <label
              htmlFor="fullName"
              className="block font-[family-name:var(--font-lato)] text-xs sm:text-sm font-bold text-[#102c4c] mb-1.5"
            >
              {f.fullName}
            </label>
            <input
              id="fullName"
              type="text"
              required
              autoComplete="name"
              value={formData.fullName}
              onChange={(e) =>
                setFormData({ ...formData, fullName: e.target.value })
              }
              className="w-full px-4 py-3 sm:py-3.5 rounded-[14px] bg-[#F7F7F7] border border-gray-200/90 text-sm font-[family-name:var(--font-lato)] text-[#102c4c] placeholder:text-[#102c4c]/40 focus:border-[#102c4c] focus:bg-white focus:ring-1 focus:ring-[#102c4c] outline-hidden transition-all"
            />
          </div>

          {/* Email & Phone Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="email"
                className="block font-[family-name:var(--font-lato)] text-xs sm:text-sm font-bold text-[#102c4c] mb-1.5"
              >
                {f.email}
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-4 py-3 sm:py-3.5 rounded-[14px] bg-[#F7F7F7] border border-gray-200/90 text-sm font-[family-name:var(--font-lato)] text-[#102c4c] placeholder:text-[#102c4c]/40 focus:border-[#102c4c] focus:bg-white focus:ring-1 focus:ring-[#102c4c] outline-hidden transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block font-[family-name:var(--font-lato)] text-xs sm:text-sm font-bold text-[#102c4c] mb-1.5"
              >
                {f.phoneWhatsApp}
              </label>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="w-full px-4 py-3 sm:py-3.5 rounded-[14px] bg-[#F7F7F7] border border-gray-200/90 text-sm font-[family-name:var(--font-lato)] text-[#102c4c] placeholder:text-[#102c4c]/40 focus:border-[#102c4c] focus:bg-white focus:ring-1 focus:ring-[#102c4c] outline-hidden transition-all"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="subject"
              className="block font-[family-name:var(--font-lato)] text-xs sm:text-sm font-bold text-[#102c4c] mb-1.5"
            >
              {f.subject}
            </label>
            <div className="relative">
              <select
                id="subject"
                value={formData.subjectIndex}
                onChange={(e) =>
                  setFormData({ ...formData, subjectIndex: Number(e.target.value) })
                }
                className="w-full px-4 py-3 sm:py-3.5 pr-10 rounded-[14px] bg-[#F7F7F7] border border-gray-200/90 text-sm font-[family-name:var(--font-lato)] text-[#102c4c] focus:border-[#102c4c] focus:bg-white focus:ring-1 focus:ring-[#102c4c] outline-hidden appearance-none cursor-pointer transition-all"
              >
                {f.subjects.map((opt, i) => (
                  <option key={i} value={i}>
                    {opt}
                  </option>
                ))}
              </select>
              <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#102c4c]/70 pointer-events-none" />
            </div>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block font-[family-name:var(--font-lato)] text-xs sm:text-sm font-bold text-[#102c4c] mb-1.5"
            >
              {f.message}
            </label>
            <textarea
              id="message"
              rows={4}
              required
              placeholder={f.messagePlaceholder}
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full px-4 py-3 sm:py-3.5 rounded-[14px] bg-[#F7F7F7] border border-gray-200/90 text-sm font-[family-name:var(--font-lato)] text-[#102c4c] placeholder:text-[#102c4c]/40 focus:border-[#102c4c] focus:bg-white focus:ring-1 focus:ring-[#102c4c] outline-hidden transition-all resize-y min-h-[110px]"
            />
          </div>

          <button
            type="submit"
            className="mt-2 flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[#102c4c] px-8 py-3.5 font-[family-name:var(--font-lato)] text-sm font-bold text-white shadow-sm transition-all duration-300 hover:bg-[#0c5675] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087ea5] sm:text-base"
          >
            {whatsappDigits ? (
              <FaWhatsapp aria-hidden="true" className="h-4 w-4 text-[#25D366]" />
            ) : (
              <FiMail aria-hidden="true" className="h-4 w-4" />
            )}
            <span>{whatsappDigits ? f.sendWhatsapp : f.sendEmail}</span>
            <FiArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>

          <p className="text-center font-[family-name:var(--font-lato)] text-xs leading-relaxed text-[#102c4c]/65">
            {whatsappDigits ? f.whatsappNote : f.emailNote}
          </p>
        </form>
      </div>
    </div>
  );
}
