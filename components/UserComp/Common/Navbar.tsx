"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowRight, FiMenu, FiShoppingCart, FiX } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useModalDismiss } from "@/shared/utils/useModalDismiss";
import { useCartStore } from "@/features/cart/useCartStore";
import { HOME_EASE } from "@/shared/utils/homeMotion";
import NavMobileMenu from "./NavMobileMenu";

interface NavigationLink {
  key: string;
  label: string;
  href: string;
}

export default function Navbar() {
  const pathname = usePathname();
  const { locale, dictionary } = useLocale();
  const shouldReduce = useReducedMotion();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const cartItemCount = useCartStore((state) => state.items.length);

  const normalizedPath = pathname.replace(/\/+$/, "");
  const isHomePage = normalizedPath === `/${locale}` || normalizedPath === "";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navDict = dictionary.nav as typeof dictionary.nav & { tripTypes?: string };
  const navLinks: NavigationLink[] = [
    { key: "home", label: navDict.home, href: `/${locale}` },
    { key: "trips", label: navDict.trips, href: `/${locale}/trips` },
    { key: "trip-types", label: navDict.tripTypes || "Experiences", href: `/${locale}/experiences` },
    { key: "ships", label: navDict.ships, href: `/${locale}/ships` },
    { key: "destinations", label: navDict.destinations, href: `/${locale}/dive-sites` },
    { key: "about", label: navDict.aboutUs, href: `/${locale}/our-story` },
    { key: "contact", label: navDict.contactUs, href: `/${locale}/get-in-touch` },
  ];

  const isLinkActive = (href: string) =>
    href === `/${locale}`
      ? normalizedPath === href || normalizedPath === ""
      : normalizedPath === href || normalizedPath.startsWith(`${href}/`);

  useModalDismiss({ isOpen: isMenuOpen, onClose: () => setIsMenuOpen(false) });

  const headerClasses = isHomePage
    ? `fixed top-0 left-0 right-0 z-50 w-full text-white transition-colors duration-300 ${
        isScrolled
          ? "bg-[#09395A]/95 shadow-lg backdrop-blur-md"
          : "bg-transparent"
      }`
    : "sticky top-0 z-50 w-full bg-[#09395A] text-white shadow-lg";

  return (
    <motion.header
      initial={shouldReduce ? undefined : { opacity: 0, y: -12 }}
      animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: HOME_EASE }}
      className={headerClasses}
    >
      <div className="mx-auto flex h-[76px] w-[calc(100%_-_36px)] max-w-[1240px] items-center justify-between gap-2 border-b border-white/20 sm:gap-5 md:w-[calc(100%_-_56px)] lg:h-[92px] xl:w-[calc(100%_-_112px)]">
        <Link href={`/${locale}`} aria-label="Marsa Bubbles home" className="shrink-0 transition-transform duration-200 hover:scale-[1.02]">
          <Image src="/marsa-bubbles-logo-light.svg" alt="Marsa Bubbles" width={360} height={80} priority unoptimized className="h-10 w-auto object-contain lg:h-12" />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 font-[family-name:var(--font-lato)] text-[14px] font-semibold lg:flex">
          {navLinks.filter((link) => link.key !== "contact").map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link key={link.key} href={link.href} className={`relative py-1 whitespace-nowrap transition-colors hover:text-[#087ea5] ${active ? "text-[#087ea5]" : "text-white"}`}>
                {link.label}
                {active && (
                  <motion.span
                    layoutId={shouldReduce ? undefined : "nav-active-underline"}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-[#087ea5]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-3">
          <motion.div
            whileHover={shouldReduce ? undefined : { scale: 1.05 }}
            whileTap={shouldReduce ? undefined : { scale: 0.95 }}
          >
            <Link
              href={`/${locale}/cart`}
              aria-label={`Shopping cart, ${cartItemCount} ${
                cartItemCount === 1 ? "item" : "items"
              }`}
              title="Shopping cart"
              className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full text-white transition hover:bg-white/10 sm:h-11 sm:w-11"
            >
              <FiShoppingCart className="h-5 w-5" />
              <motion.span
                key={cartItemCount}
                initial={shouldReduce ? undefined : { scale: 0.75 }}
                animate={shouldReduce ? undefined : { scale: 1 }}
                transition={{ duration: 0.2, ease: HOME_EASE }}
                className="absolute -top-0.5 -right-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-[#e1f6fa] px-1 text-[10px] font-bold text-[#102c4c]"
              >
                {cartItemCount}
              </motion.span>
            </Link>
          </motion.div>
          <motion.div
            whileHover={shouldReduce ? undefined : { scale: 1.03 }}
            whileTap={shouldReduce ? undefined : { scale: 0.97 }}
            className="hidden sm:inline-flex"
          >
            <Link href={`/${locale}/get-in-touch`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#e1f6fa] px-5 py-2.5 text-sm font-bold whitespace-nowrap text-[#122E43] transition hover:bg-[#c2e8ee]">
              <span>{navDict.contactUs}</span>
              <FiArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
          <button type="button" onClick={() => setIsMenuOpen((open) => !open)} aria-label={isMenuOpen ? "Close navigation" : "Open navigation"} aria-expanded={isMenuOpen} className="grid h-10 w-10 place-items-center rounded-lg text-white transition hover:bg-white/10 sm:h-11 sm:w-11 lg:hidden">
            {isMenuOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      <NavMobileMenu isOpen={isMenuOpen} locale={locale} pathname={normalizedPath} navLinks={navLinks} bookNowLabel={navDict.bookNow || "Book a trip"} onClose={() => setIsMenuOpen(false)} />
    </motion.header>
  );
}
