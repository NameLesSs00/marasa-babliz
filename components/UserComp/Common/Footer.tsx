"use client";

import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTelegramPlane, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useSiteSettings } from "@/features/settings/useSettings";

export default function Footer() {
  const { locale, dictionary } = useLocale();
  const settings = useSiteSettings();
  const exploreLinks = [
    { label: dictionary.footer.links.home, href: `/${locale}` },
    { label: dictionary.footer.links.trips, href: `/${locale}/trips` },
    { label: dictionary.footer.links.tripTypes, href: `/${locale}/trip-types` },
    { label: dictionary.footer.links.destinations, href: `/${locale}/destinations` },
  ];
  const discoverLinks = [
    { label: dictionary.footer.links.aboutUs, href: `/${locale}/about` },
    { label: dictionary.footer.links.faq, href: `/${locale}/faq` },
    { label: dictionary.footer.links.contactUs, href: `/${locale}/contact` },
  ];
  const socialLinks = [
    { label: "Facebook", href: settings.facebook_url, icon: FaFacebookF },
    { label: "Instagram", href: settings.instagram_url, icon: FaInstagram },
    { label: "X", href: settings.x_url, icon: FaXTwitter },
    { label: "TikTok", href: settings.tiktok_url, icon: FaTiktok },
    { label: "Telegram", href: settings.telegram_url, icon: FaTelegramPlane },
  ].filter((link) => Boolean(link.href));

  return (
    <footer className="bg-[#092B48] py-14 text-white sm:py-16">
      <div className="mx-auto w-[calc(100%-36px)] max-w-[1240px] md:w-[calc(100%-56px)] xl:w-[calc(100%-112px)]">
        <div className="grid grid-cols-2 gap-x-7 gap-y-10 md:grid-cols-4 md:gap-10">
          <div className="col-span-2 md:col-span-1">
            <Link href={`/${locale}`} aria-label="Egypt Travel Swiss home" className="inline-block"><Image src="/logo.png" alt="Egypt Travel Swiss" width={136} height={78} className="h-14 w-auto object-contain" /></Link>
            <p className="mt-5 max-w-xs font-[family-name:var(--font-lato)] text-sm leading-relaxed text-[#B8CDD1]">{dictionary.footer.tagline}</p>
            {socialLinks.length > 0 && <div className="mt-5 flex gap-3">{socialLinks.map((social) => { const Icon = social.icon; return <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`Follow us on ${social.label}`} className="grid h-9 w-9 place-items-center rounded-full border border-[#B8CDD1]/60 text-[#B8CDD1] transition hover:border-[#FFAD3D] hover:text-[#FFAD3D]"><Icon className="h-4 w-4" /></a>; })}</div>}
          </div>
          <FooterColumn title="Explore" links={exploreLinks} />
          <FooterColumn title="Discover" links={discoverLinks} />
          <div>
            <h3 className="font-[family-name:var(--font-lato)] text-base font-bold">Plan your visit</h3>
            <div className="mt-4 space-y-2 font-[family-name:var(--font-lato)] text-sm text-[#B8CDD1]"><p>{settings.address || "Marsa Alam, Egypt"}</p>{settings.email && <a href={`mailto:${settings.email}`} className="block transition hover:text-[#FFAD3D]">{settings.email}</a>}{settings.phone_number && <a href={`tel:${settings.phone_number}`} className="block transition hover:text-[#FFAD3D]">{settings.phone_number}</a>}<Link href={`/${locale}/contact`} className="block pt-1 font-bold text-white transition hover:text-[#FFAD3D]">{dictionary.footer.links.contactUs}</Link></div>
          </div>
        </div>
        <div className="mt-11 flex flex-col gap-2 border-t border-[#31515A] pt-5 font-[family-name:var(--font-lato)] text-xs text-[#B8CDD1] sm:flex-row sm:items-center sm:justify-between">
          <span>&copy; {new Date().getFullYear()} Marsa Babliz. {dictionary.footer.allRights}</span>
          <span>
            {dictionary.footer.poweredBy}{" "}
            <a
              href="https://tech-gear.net/en"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline-offset-4 transition hover:text-[#FFAD3D] hover:underline"
            >
              Tech Gear Solutions
            </a>
          </span>
          <span>English · Marsa Alam, Egypt</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: Array<{ label: string; href: string }> }) {
  return <div><h3 className="font-[family-name:var(--font-lato)] text-base font-bold">{title}</h3><div className="mt-4 space-y-2">{links.map((link) => <Link key={link.href} href={link.href} className="block font-[family-name:var(--font-lato)] text-sm text-[#B8CDD1] transition hover:text-[#FFAD3D]">{link.label}</Link>)}</div></div>;
}
