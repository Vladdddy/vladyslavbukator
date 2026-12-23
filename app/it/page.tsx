import type { Metadata } from "next";
import { Home } from "@/components/home";
import { alternates } from "@/lib/i18n";
import { description, site } from "@/lib/site";

const title = `${site.name}, ${site.role}`;

export const metadata: Metadata = {
  title: { absolute: title },
  description: description.it,
  alternates: alternates("/", "it"),
  openGraph: { type: "website", siteName: site.name, title, description: description.it, url: "/it", locale: "it_IT", images: "/opengraph-image" },
};

export default function Page() {
  return <Home lang="it" />;
}
