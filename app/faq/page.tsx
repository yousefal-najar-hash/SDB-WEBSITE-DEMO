import type { Metadata } from "next";
import { FaqPage } from "@/components/pages/faq-page";
import { translations } from "@/lib/translations";

export const metadata: Metadata = {
  title: translations.en.nav.faq,
  description: translations.en.meta.faqDescription,
};

export default function Page() {
  return <FaqPage />;
}
