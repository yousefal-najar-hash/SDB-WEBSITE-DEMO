import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/contact-page";
import { translations } from "@/lib/translations";

export const metadata: Metadata = {
  title: translations.en.nav.contact,
  description: translations.en.meta.contactDescription,
};

export default function Page() {
  return <ContactPage />;
}
