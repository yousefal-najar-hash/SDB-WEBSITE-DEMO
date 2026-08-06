"use client";

import { FaqList } from "@/components/faq-list";
import { useLanguage } from "@/components/language-provider";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";

export function FaqPage() {
  const { t } = useLanguage();

  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeading
          badge={t.faq.badge}
          title={t.faq.title}
          subtitle={t.faq.subtitle}
        />
        <div className="mt-8">
          <FaqList />
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <Card className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                {t.faq.ctaTitle}
              </h2>
              <p className="mt-2 text-sm text-slate-600">{t.faq.ctaSubtitle}</p>
            </div>
            <ButtonLink href="/contact">{t.common.contactUs}</ButtonLink>
          </Card>
        </div>
      </section>
    </div>
  );
}
