import type { Metadata } from "next";
import { HomePage } from "@/components/pages/home-page";
import { translations } from "@/lib/translations";

export const metadata: Metadata = {
  title: {
    absolute: translations.en.meta.homeTitle,
  },
  description: translations.en.meta.homeDescription,
};

export default function Page() {
  return <HomePage />;
}
