"use client";

import { useLanguage } from "@/components/language-provider";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";

export function ServicesPage() {
  const { t } = useLanguage();

  return (
    <div>
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading
            badge={t.services.badge}
            title={t.services.title}
            subtitle={t.services.subtitle}
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="grid gap-4 lg:grid-cols-2">
          {t.services.items.map((service) => (
            <Card key={service.title}>
              <h3 className="text-xl font-semibold text-slate-900">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {service.description}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {service.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-1 text-brand-600">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading
            title={t.services.processTitle}
            subtitle={t.services.processSubtitle}
            className="[&_h2]:text-white [&_p]:text-slate-300"
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {t.services.process.map((step) => (
              <Card
                key={step.step}
                className="border-slate-800 bg-slate-900 text-white hover:shadow-none"
              >
                <p className="text-sm font-semibold text-brand-300">{step.step}</p>
                <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {step.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Card className="flex flex-col items-start justify-between gap-6 bg-brand-50 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {t.services.ctaTitle}
            </h2>
            <p className="mt-2 text-sm text-slate-600">{t.services.ctaSubtitle}</p>
          </div>
          <ButtonLink href="/contact">{t.common.contactUs}</ButtonLink>
        </Card>
      </section>
    </div>
  );
}
