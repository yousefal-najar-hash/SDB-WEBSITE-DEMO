"use client";

import { ContactForm } from "@/components/contact-form";
import { useLanguage } from "@/components/language-provider";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";

export function ContactPage() {
  const { t } = useLanguage();

  const details = [
    { label: t.contact.addressLabel, value: t.contact.address },
    { label: t.contact.emailLabel, value: t.contact.email },
    { label: t.contact.phoneLabel, value: t.contact.phone },
    { label: t.contact.hoursLabel, value: t.contact.hours },
  ];

  return (
    <div>
      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading
            badge={t.contact.badge}
            title={t.contact.title}
            subtitle={t.contact.subtitle}
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <Card className="h-fit space-y-5">
              <h3 className="text-lg font-semibold text-slate-900">
                {t.contact.detailsTitle}
              </h3>
              <dl className="space-y-4">
                {details.map((item) => (
                  <div key={item.label}>
                    <dt className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm text-slate-800">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </Card>

            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
