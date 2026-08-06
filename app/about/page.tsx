import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/about-page";
import { translations } from "@/lib/translations";

export const metadata: Metadata = {
  title: translations.en.nav.about,
  description: translations.en.meta.aboutDescription,
};

export default function Page() {
  return <AboutPage />;
}
