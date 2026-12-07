"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiArrowRight, FiChevronRight } from "react-icons/fi";
import { HOME_EASE } from "@/shared/utils/homeMotion";

interface NavigationLink {
  key: string;
  label: string;
  href: string;
}

interface NavMobileMenuProps {
  isOpen: boolean;
  locale: string;
  pathname: string;
  navLinks: NavigationLink[];
  bookNowLabel?: string;
  onClose: () => void;
}

export default function NavMobileMenu({
  isOpen,
  locale,
  pathname,
  navLinks,
  bookNowLabel = "Book a trip",
  onClose,
}: NavMobileMenuProps) {
  const shouldReduce = useReducedMotion();
  const isLinkActive = (href: string) =>
    href === `/${locale}`
      ? pathname === href || pathname === ""
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.button
            type="button"
            aria-label="Close navigation"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 h-full w-full bg-[#052A36]/70 backdrop-blur-sm"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="absolute top-[76px] right-[18px] left-[18px] rounded-xl bg-[#07333E] p-5 shadow-2xl"
          >
            <nav className="flex flex-col" aria-label="Mobile navigation">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.key}
                  initial={shouldReduce ? undefined : { opacity: 0, x: -8 }}
                  animate={shouldReduce ? undefined : { opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.035, ease: HOME_EASE }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className={`flex items-center justify-between border-b border-white/10 px-2 py-4 text-sm font-bold ${
                      isLinkActive(link.href) ? "text-[#087ea5]" : "text-white"
                    }`}
                  >
                    <span>{link.label}</span>
                    <FiChevronRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              ))}
              <Link
                href={`/${locale}/trips`}
                onClick={onClose}
                className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#e1f6fa] px-5 py-2.5 text-sm font-bold text-[#122E43]"
              >
                <span>{bookNowLabel}</span>
                <FiArrowRight className="h-4 w-4" />
              </Link>
            </nav>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
