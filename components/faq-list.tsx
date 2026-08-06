"use client";

import { useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { Card } from "@/components/ui/card";

export function FaqList() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {t.faq.items.map((item, index) => {
        const open = openIndex === index;
        return (
          <Card key={item.question} className="p-0 overflow-hidden">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start"
              aria-expanded={open}
              onClick={() => setOpenIndex(open ? null : index)}
            >
              <span className="text-base font-semibold text-slate-900">
                {item.question}
              </span>
              <span
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 transition ${
                  open ? "rotate-45" : ""
                }`}
                aria-hidden="true"
              >
                +
              </span>
            </button>
            {open ? (
              <div className="border-t border-slate-100 px-5 py-4 text-sm leading-7 text-slate-600">
                {item.answer}
              </div>
            ) : null}
          </Card>
        );
      })}
    </div>
  );
}
