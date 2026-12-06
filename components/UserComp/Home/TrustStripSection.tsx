"use client";

import { FiCompass, FiUsers } from "react-icons/fi";
import { LuShieldCheck } from "react-icons/lu";
import { useLocale } from "@/shared/providers/LocaleProvider";

export default function TrustStripSection() {
  const { dictionary } = useLocale();
  const trustDict = (
    dictionary.homePage as {
      trust?: {
        safety?: string;
        knowledge?: string;
        skillLevels?: string;
      };
    }
  )?.trust;

  const items = [
    {
      id: "safety",
      label: trustDict?.safety || "Safety-led experiences",
      icon: LuShieldCheck,
    },
    {
      id: "knowledge",
      label: trustDict?.knowledge || "Local Red Sea knowledge",
      icon: FiCompass,
    },
    {
      id: "skill-levels",
      label: trustDict?.skillLevels || "Adventures for different skill levels",
      icon: FiUsers,
    },
  ];

  return (
    <section
      aria-label="Key guarantees"
      className="w-full bg-[#fff5e6] text-[#102c4c]"
    >
      <div className="mx-auto grid w-[calc(100%-36px)] max-w-[1240px] grid-cols-1 gap-[13px] py-[19px] md:w-[calc(100%-56px)] sm:grid-cols-3 sm:gap-6 sm:py-[30px] xl:w-[calc(100%-112px)]">
        {items.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className={`flex items-center justify-start gap-3 font-[family-name:var(--font-lato)] text-sm font-semibold sm:justify-center ${
                idx > 0 ? "sm:border-l sm:border-[#dbe8ed] sm:pl-6" : ""
              }`}
            >
              <Icon
                aria-hidden="true"
                className="h-[27px] w-[27px] shrink-0 text-[#0c82a8]"
              />
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
