import type { Metadata } from "next";
import { ServicesPage } from "@/components/pages/services-page";
import { translations } from "@/lib/translations";

export const metadata: Metadata = {
  title: translations.en.nav.services,
  description: translations.en.meta.servicesDescription,
};

export default function Page() {
  return <ServicesPage />;
}
