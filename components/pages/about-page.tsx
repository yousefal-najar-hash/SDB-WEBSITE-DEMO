"use client";

import { useLanguage } from "@/components/language-provider";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";

export function AboutPage() {
  const { t } = useLanguage();

  return (
    <div>
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading
            badge={t.about.badge}
            title={t.about.title}
            subtitle={t.about.subtitle}
            className="[&_h2]:text-white [&_p]:text-slate-300 [&_span]:bg-white/10 [&_span]:text-brand-100"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {t.about.storyTitle}
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
              {t.about.storyParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {t.about.stats.map((stat) => (
              <Card key={stat.label} className="bg-brand-50/50">
                <p className="text-3xl font-bold text-brand-700">{stat.value}</p>
                <p className="mt-2 text-sm text-slate-600">{stat.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading
            title={t.about.valuesTitle}
            subtitle={t.about.valuesSubtitle}
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {t.about.values.map((value) => (
              <Card key={value.title}>
                <h3 className="text-lg font-semibold text-slate-900">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {value.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeading
          title={t.about.teamTitle}
          subtitle={t.about.teamSubtitle}
        />
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {t.about.team.map((member) => (
            <Card key={member.name}>
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-lg font-semibold text-white">
                {member.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                {member.name}
              </h3>
              <p className="text-sm font-medium text-brand-700">{member.role}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{member.bio}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
