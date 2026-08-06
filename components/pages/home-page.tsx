"use client";

import { useLanguage } from "@/components/language-provider";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";

export function HomePage() {
  const { t } = useLanguage();

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-brand-950 to-brand-800 text-white">
        <div className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_top,_#60a5fa_0,_transparent_45%),radial-gradient(circle_at_bottom_left,_#22d3ee_0,_transparent_35%)]" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:py-28">
          <div className="space-y-6">
            <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide uppercase backdrop-blur">
              {t.home.badge}
            </span>
            <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {t.home.heroTitle}
            </h1>
            <p className="max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">
              {t.home.heroSubtitle}
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact">{t.home.primaryCta}</ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                {t.home.secondaryCta}
              </ButtonLink>
            </div>
          </div>

          <Card className="border-white/10 bg-white/10 text-white backdrop-blur">
            <p className="text-sm font-semibold tracking-wide text-brand-100 uppercase">
              {t.meta.tagline}
            </p>
            <ul className="mt-5 space-y-4 text-sm leading-6 text-slate-100">
              {t.home.benefits.slice(0, 3).map((benefit) => (
                <li key={benefit.title} className="flex gap-3">
                  <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-300" />
                  <span>
                    <strong className="block text-white">{benefit.title}</strong>
                    {benefit.description}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeading
          title={t.home.benefitsTitle}
          subtitle={t.home.benefitsSubtitle}
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.home.benefits.map((benefit) => (
            <Card key={benefit.title}>
              <h3 className="text-lg font-semibold text-slate-900">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {benefit.description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading
            title={t.home.featuredTitle}
            subtitle={t.home.featuredSubtitle}
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {t.home.featured.map((item) => (
              <Card key={item.title} className="bg-white">
                <div className="mb-4 h-10 w-10 rounded-xl bg-brand-100 text-center text-lg leading-10 text-brand-700">
                  ◆
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeading
          title={t.home.testimonialsTitle}
          subtitle={t.home.testimonialsSubtitle}
        />
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {t.home.testimonials.map((item) => (
            <Card key={item.name}>
              <p className="text-sm leading-7 text-slate-700">&ldquo;{item.quote}&rdquo;</p>
              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="font-semibold text-slate-900">{item.name}</p>
                <p className="text-sm text-slate-500">{item.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-brand-600">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center">
          <div className="max-w-2xl text-white">
            <h2 className="text-3xl font-bold tracking-tight">{t.home.ctaTitle}</h2>
            <p className="mt-2 text-brand-50">{t.home.ctaSubtitle}</p>
          </div>
          <ButtonLink href="/contact" variant="secondary">
            {t.common.contactUs}
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
