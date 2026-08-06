"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language-provider";

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div className="space-y-3">
          <p className="text-lg font-semibold text-white">{t.common.companyName}</p>
          <p className="text-sm leading-6 text-slate-400">{t.footer.description}</p>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold tracking-wide text-white uppercase">
            {t.footer.quickLinks}
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/about" className="hover:text-white">
                {t.nav.about}
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-white">
                {t.nav.services}
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-white">
                {t.nav.faq}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                {t.nav.contact}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold tracking-wide text-white uppercase">
            {t.footer.contactInfo}
          </p>
          <ul className="space-y-2 text-sm">
            <li>{t.contact.address}</li>
            <li>
              <a href={`mailto:${t.contact.email}`} className="hover:text-white">
                {t.contact.email}
              </a>
            </li>
            <li>
              <a href={`tel:${t.contact.phone}`} className="hover:text-white">
                {t.contact.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-slate-500 sm:px-6">
          © 2026 {t.common.companyName}. {t.common.rights}
        </p>
      </div>
    </footer>
  );
}
