import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";
import { getLegal } from "@/lib/legal";

const d = getLegal("cookie-policy");
export const metadata: Metadata = withSeo({ title: d.title, description: d.description, alternates: { canonical: "/cookie-policy" } });

export default function Page() {
  return <LegalPage slug="cookie-policy" />;
}
