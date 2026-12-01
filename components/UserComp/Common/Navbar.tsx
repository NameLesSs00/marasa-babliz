"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FiArrowRight, FiMenu, FiX } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useModalDismiss } from "@/shared/utils/useModalDismiss";
import NavMobileMenu from "./NavMobileMenu";

interface NavigationLink {
  key: string;
  label: string;
  href: string;
}

export default function Navbar() {
  const pathname = usePathname();
  const { locale, dictionary } = useLocale();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks: NavigationLink[] = [
    { key: "trips", label: dictionary.nav.trips, href: `/${locale}/trips` },
    { key: "destinations", label: dictionary.nav.destinations, href: `/${locale}/destinations` },
    { key: "about", label: dictionary.nav.aboutUs, href: `/${locale}/about` },
    { key: "contact", label: dictionary.nav.contactUs, href: `/${locale}/contact` },
  ];

  useModalDismiss({ isOpen: isMenuOpen, onClose: () => setIsMenuOpen(false) });

  return (
    <header className="sticky top-0 z-50 w-full bg-[#09395A] text-white shadow-lg">
      <div className="mx-auto flex h-[76px] w-[calc(100%_-_36px)] max-w-[1320px] items-center justify-between gap-5 border-b border-white/20 lg:h-[92px] lg:w-[calc(100%_-_56px)]">
        <Link href={`/${locale}`} aria-label="Egypt Travel Swiss home" className="shrink-0">
          <Image src="/logo.png" alt="Egypt Travel Swiss" width={128} height={72} priority className="h-11 w-auto object-contain lg:h-14" />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 font-[family-name:var(--font-lato)] text-[13px] font-bold lg:flex">
          {navLinks.map((link) => (
            <Link key={link.key} href={link.href} className={`transition-colors hover:text-[#FFAD3D] ${pathname.startsWith(link.href) ? "text-[#FFAD3D]" : "text-white"}`}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href={`/${locale}/trips`} className="hidden min-h-11 items-center gap-2 rounded-lg bg-[#FFAD3D] px-4 py-2 text-sm font-bold text-[#102C4C] transition hover:bg-[#F5C978] sm:inline-flex">
            <span>Book a Trip</span>
            <FiArrowRight className="h-4 w-4" />
          </Link>
          <button type="button" onClick={() => setIsMenuOpen((open) => !open)} aria-label={isMenuOpen ? "Close navigation" : "Open navigation"} aria-expanded={isMenuOpen} className="grid h-11 w-11 place-items-center rounded-lg text-white transition hover:bg-white/10 lg:hidden">
            {isMenuOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      <NavMobileMenu isOpen={isMenuOpen} locale={locale} pathname={pathname} navLinks={navLinks} onClose={() => setIsMenuOpen(false)} />
    </header>
  );
}
