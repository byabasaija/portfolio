import Script from "next/script";

import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";

import Header from "@/components/layout/header";
import Footer from "@/components/site/footer";
import SiteMotion from "@/components/site/motion";
import { ProgressBar } from "@/components/progress-bar";
import { WebVitals } from "@/components/web-vitals";
import config from "@/config";
import { themeInitScript } from "@/lib/theme";

import type { Metadata } from "next";
import type { JsonLdHtml } from "@/types/json-ld";
import { Analytics } from "@vercel/analytics/next";

import "@/app/fonts.css";
import "@/app/globals.css";
import "@/styles/site.css";

const {
  googleAnalyticId,
  googleTagManagerId,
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
          href="/fonts/CreatoDisplay-Medium.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
      </head>
      <WebVitals gaId={googleAnalyticId} />
      <body id="top">
        {/* First-visit loader. Words are drawn by CSS from data attributes so
            they never show up as page text or in link previews. */}
        <div className="loader" aria-hidden="true">
          <div className="bar">
            <div className="fill" />
          </div>
          <div className="loader-label">
            <span className="ld-txt" data-t="Loading…" />
            <span className="count" data-n="0" />
          </div>
        </div>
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
      <GoogleAnalytics gaId={googleAnalyticId} />
      <GoogleTagManager gtmId={googleTagManagerId} />
    </html>
  );
}

export default HomeLayout;
