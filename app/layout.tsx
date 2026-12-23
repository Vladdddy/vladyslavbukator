import type { Metadata, Viewport } from "next";
import { Geist_Mono, Onest } from "next/font/google";
import { Backdrop } from "@/components/backdrop";
import { Contact } from "@/components/contact";
import { Nav } from "@/components/nav";
import { Providers } from "@/components/providers";
import { description, site, siteUrl } from "@/lib/site";
import "./globals.css";

const onest = Onest({ variable: "--font-onest", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], preload: false });

const title = `${site.name}, ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${site.name}` },
  description: description.en,
  openGraph: { type: "website", siteName: site.name, title, description: description.en, url: "/", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#050609", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-intro="" data-scroll-behavior="smooth" className={`${onest.variable} ${geistMono.variable} antialiased`}>
      <body>
        <noscript>
          <style>{`[data-reveal],[data-reveal] *{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <Providers>
          <Backdrop />
          <Nav />
          <main id="main">{children}</main>
          <Contact />
        </Providers>
      </body>
    </html>
  );
}
