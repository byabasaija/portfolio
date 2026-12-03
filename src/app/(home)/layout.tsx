import Script from "next/script";

import Header from "@/components/layout/header";
import Footer from "@/components/site/footer";
import SiteMotion from "@/components/site/motion";
import { ProgressBar } from "@/components/progress-bar";
import config from "@/config";
import { themeInitScript } from "@/lib/theme";

import type { Metadata } from "next";
import type { JsonLdHtml } from "@/types/json-ld";
import { Analytics } from "@vercel/analytics/next";

import "@/app/fonts.css";
import "@/app/globals.css";
import "@/styles/site.css";

const {
  author,
  navigationLinks,
  jsonLdPerson,
  homeMetaData,
} = config;

export const metadata: Metadata = homeMetaData;

const addJsonLd = (): JsonLdHtml => {
  return {
    __html: JSON.stringify(jsonLdPerson, null, 2),
  };
};

function HomeLayout({ children }: { readonly children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link
          rel="preload"
          href="/fonts/CreatoDisplay-Medium.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body id="top">
        <ProgressBar className="fixed top-0 z-[60] h-[2px] bg-ink">
          <Header name={author} navigationLinks={navigationLinks} />
          <main>{children}</main>
          <Footer />
        </ProgressBar>
        <SiteMotion />
        <Script
          id="application/ld+json"
          type="application/ld+json"
          dangerouslySetInnerHTML={addJsonLd()}
          key="byabasaija-website-jsonld"
        />
        <Analytics />
      </body>
    </html>
  );
}

export default HomeLayout;
